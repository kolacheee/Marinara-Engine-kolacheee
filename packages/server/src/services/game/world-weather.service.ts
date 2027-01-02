// ──────────────────────────────────────────────
// Game: the weather where the party is (user, 2026-11-13: "is weather reflected realistically in desert
// regions and so on"). A game with a world reads its climate from the map cell the party stands on
// (shared climate.ts); one without reads the old biome from the place's name. Either way the weather
// follows the game's clock and drifts rather than being rolled fresh, the season is the place's own (the
// south's summer, the tropics' wet season), and a weather the Game Master asks for is fitted to the place.
// ──────────────────────────────────────────────
import {
  normalizeWeatherType,
  shipAiOf,
  toldAlienWeather,
  toldSpaceWeather,
  gameStoryFromMetadata,
  readStoryLedger,
  storySeasonAt,
  storyState,
  environmentHoldAt,
  environmentHoldNote,
  readEnvironmentHolds,
  worldEnvironmentHolds,
  worldClimateAt,
  worldClimateOfBiome,
  worldWeatherAt,
  worldWeatherFit,
  worldWeatherNote,
  worldWalkFromMetadata,
  worldWeatherCellOf,
  WORLD_CLIMATE_LABELS,
  type GameWorld,
  type WorldSpaceGround,
  type WorldExoticSky,
  type GameLightHold,
  type WeatherType,
  type WorldClimate,
  type WorldClimateZone,
  type WorldSeason,
  type WorldWeather,
  worldTrip,
  worldTripDays,
  worldPlaceByName,
  worldPlaceNearest,
} from "@marinara-engine/shared";
import { overworldMeans } from "./overworld.service.js";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { loadGameWorld } from "./game-world.service.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import { gamePartyPlace } from "./made-battlefield.service.js";
import { createInitialTime, type GameTime } from "./time.service.js";
import { inferBiome, weatherDescription, type WeatherState } from "./weather.service.js";

/** How long a weather the Game Master set holds before the sky takes over again (game minutes). */
export const GAME_WEATHER_FORCED_MINUTES = 8 * 60;

/** What the chat keeps as `gameWeather`: the old shape, plus where it came from. */
export interface GameWeatherState extends WeatherState {
  climate?: {
    zone: WorldClimateZone;
    label: string;
    season: WorldSeason;
    seasonLabel: string;
    exotic?: WorldExoticSky;
  };
  /** One line for the Game Master on the climate and what cannot happen here now. */
  note?: string;
  /** A weather the Game Master or scene asked for, held until `until` (game minutes); `asked` when it was
   *  changed to fit the place. */
  /** `where`: the place it was asked for; it holds only there (space playtest 2027-01-01: a debris shower followed the
   *  party to the next habitat). */
  forced?: { type: WeatherType; asked: WeatherType; until: number; where?: string };
  /** (fork) The map cell the weather was read at; a made-up spot with nothing in its name to go by stays there. */
  spot?: { x: number; y: number };
  /** Always night, dusk or day where the party is, by a hold (environment.ts). */
  light?: GameLightHold;
  /** The holds over where the party is, part by part, and the places holding them. */
  held?: {
    places: string[];
    weather?: WeatherType;
    season?: WorldSeason;
    light?: GameLightHold;
    note?: string;
  };
}

function minutesOf(time: GameTime) {
  return (time.day - 1) * 24 * 60 + time.hour * 60 + time.minute;
}

function chatSeed(chatId: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < chatId.length; i++) h = Math.imul(h ^ chatId.charCodeAt(i), 0x01000193) >>> 0;
  return h >>> 0;
}

/** The climate where the party is, the season the story holds the place at, if any, and the Game
 *  Master's holds over it (environment.ts). */
async function climateHere(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  location: string,
  day: number,
  asked?: string,
  told = "",
): Promise<{
  climate: WorldClimate;
  seed: number;
  held: WorldSeason | null;
  hold: GameEnvironmentHoldHere;
  where: string;
  spot?: { x: number; y: number };
}> {
  const indoorsByName = inferBiome(location) === "underground";
  const replies = await gameRepliesBefore(db, chatId).catch(() => null);
  let holds = readEnvironmentHolds(replies?.all ?? []);
  try {
    const world = await loadGameWorld(db, chatId, meta);
    // The world's own held places (its brief, from the lore) first; the replies change them.
    if (world) holds = readEnvironmentHolds(replies?.all ?? [], worldEnvironmentHolds(world));
    if (world && replies) {
      const placeId = asked ?? (await gamePartyPlace(world, chatId, meta, replies));
      const place = world.world.places.find((each) => each.id === placeId);
      const start = world.world.places.find((each) => each.id === world.world.startId);
      let at =
        (place ? worldWeatherCellOf(world, place) : undefined) ??
        toldSpotAt(world, location, meta) ??
        start?.at ?? { x: 0, y: 0 };
      // The story has the party off the planet, not on it ("beside the wreck", "in orbit", "on the hull"): the space round
      // it (space recheck 2027-01-02: a flare spacewalk by a wreck read the capital world's cloudy sky).
      if (
        world.kit.scale === "sector" &&
        (OFF_WORLD.test(location) || OUTSIDE.test(told)) &&
        worldClimateAt(world, at.y * world.world.width + at.x).zone !== "space"
      )
        at = nearestSpace(world, at, SPOT_KINDS.find(([, words]) => words.test(location))?.[0] ?? null, 4) ?? at;
      const climate = worldClimateAt(world, at.y * world.world.width + at.x);
      const story = gameStoryFromMetadata(meta, world);
      const season = story
        ? storySeasonAt(story, storyState(story, readStoryLedger(replies.all)).seasons, world, placeId, day)
        : null;
      return {
        climate: indoorsByName ? { ...climate, zone: "underground", meanTemp: 13, swing: 0 } : climate,
        seed: world.seed,
        held: season?.held ? season.season : null,
        hold: environmentHoldAt(holds, world, placeId, location),
        where: placeId ?? location,
        spot: at,
      };
    }
  } catch (err) {
    logger.warn(err, "Game weather: could not read the world for chat %s; using the place name", chatId);
  }
  return {
    climate: worldClimateOfBiome(inferBiome(location)),
    seed: chatSeed(chatId),
    held: null,
    hold: environmentHoldAt(holds, null, null, location),
    where: location,
  };
}

/** Words in the player's line or the reply that put the party outside the ship, whatever the story calls the spot (space
 *  recheck 2027-01-02: a spacewalk by a wreck at "Buoy Line, Third Marker" read the planet's sky, and its flare hurt no one). */
const OUTSIDE =
  /\b(?:space ?walk(?:s|ing|ed)?|tethered|untethered|(?:clip|clips|clipped|clipping) (?:\w+ )?tether|tether (?:line|clips?)|mag-?boots?|outside the (?:ship|hull|airlock|station)|out on the hull|on the (?:outer )?hull|(?:against|along|across|over|onto) the (?:\w+ )?(?:hull|flank|plating|cradle ring|docking ring|outer ring)|(?:airlock )?(?:spits|lets|throws|opens onto|yawns onto) (?:you|them|us|the party)(?: out)?|outer hull|out into (?:the )?(?:void|vacuum|black|dark)|beside the wreck|adrift|open vacuum)\b/i;

/** Whether a reply tells the party outside a ship or station, in space's weather. */
/** Whether the party is out in space's weather after this exchange (owner 2027-01-02: exposure adds radiation). The player's
 *  own line counts as much as the reply, and out stays out until a line brings them back in: the Game Master finds new
 *  words for a spacewalk each turn (recheck 2027-01-02: five turns in a flare, four missed). */
export function gamePartyOutside(said: string, reply: string, wasOutside: boolean): boolean {
  const lines = [said, reply].map((text) => text.replace(/\[(?:choices?|options?|actions?)\b[^\]]*\]/giu, " "));
  let out = wasOutside;
  for (const text of lines) {
    const outAt = [...text.matchAll(new RegExp(OUTSIDE.source, "gi"))].at(-1);
    const inAt = [...text.matchAll(new RegExp(INSIDE_AGAIN.source, "gi"))].at(-1);
    if (outAt && (!inAt || inAt.index < outAt.index)) out = true;
    else if (inAt) out = false;
  }
  return out;
}

export function gameToldOutside(text: string | undefined): boolean {
  // the prose only: hidden tags hold the player's next choices ("Cycle back inside"), not where they are (recheck
  // 2027-01-02: a choice cancelled every spacewalk)
  const prose = (text ?? "").replace(/\[(?:choices?|options?|actions?)\b[^\]]*\]/giu, " ");
  const out = [...prose.matchAll(new RegExp(OUTSIDE.source, "gi"))].at(-1);
  if (!out) return false;
  // back inside only after the last time the reply had them out
  return !INSIDE_AGAIN.test(prose.slice(out.index + out[0].length));
}

/** A reply that ends with the party back inside, or only talks of the hull from within (recheck 2027-01-02: "hull
 *  plating" and "EVAs" told from inside a belted cabin raised the dose). */
const INSIDE_AGAIN =
  /\b(?:back (?:in|inside|aboard)|safely inside|(?:the )?(?:inner )?(?:airlock|hatch) (?:cycles|seals|hisses) (?:shut|closed)|helmets? off|out of (?:the|their|your) suits?|strapped in|belted in|in (?:the|your|their) (?:seat|crash couch|bunk))\b/i;

/** Words that put the party out in space, off the planet it is near. */
const OFF_WORLD =
  /\b(?:in orbit|orbit(?:ing)?|wreck(?:age)?|derelict|adrift|drifting|deep space|open space|the void|space ?walk(?:ing)?|on the hull|outer hull|airlock|debris field|asteroids?|nebula|hulk)\b/i;

// A spot the story makes up (final space playtest 2027-01-02: "off Orembraveth", "Blackgravel Shoals" were read at the
// start place, an asteroid field, so an ion storm told in a nebula became debris).
const SPOT_KINDS: [WorldSpaceGround, RegExp][] = [
  ["nebula", /\b(nebula[es]?|gas cloud|veil|shroud)\b/i],
  ["asteroids", /\b(asteroids?|belt|shoals?|gravel|rocks?|debris field|boulders?|ring field)\b/i],
  ["gravity_well", /\b(gravity well|black hole|singularity|event horizon|lens(ing)?)\b/i],
  ["star", /\b(corona|sun|star|stellar|solar)\b/i],
];

/** Where a spot that is no place on the map stands: where the party roams, a map place the name holds ("off
 *  Orembraveth"), or, in space, the nearest cell of the kind the name says ("the nebula") round where the party was
 *  last. Null when nothing fits. */
function toldSpotAt(
  world: GameWorld,
  location: string,
  meta: Record<string, unknown>,
): { x: number; y: number } | null {
  const walk = worldWalkFromMetadata(meta);
  if (walk?.at) return { x: Math.round(walk.at.x), y: Math.round(walk.at.y) };
  const text = location.toLowerCase();
  const named = world.world.places
    .filter(
      (each) =>
        each.name.length >= 3 &&
        new RegExp(`\\b${each.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(text),
    )
    .sort((a, b) => b.name.length - a.name.length)[0];
  if (named) {
    // "off Orembraveth" is the space round the planet, not its surface (recheck 2027-01-02: a spot off a desert world
    // got 27 °C and clear skies)
    const kindNear = SPOT_KINDS.find(([, words]) => words.test(location))?.[0];
    // ("Gravity well off Kaventhar", a station already in space, is the well next to it: recheck 2027-01-02)
    if (worldClimateAt(world, named.at.y * world.world.width + named.at.x).zone === "space")
      return (kindNear && nearestSpace(world, named.at, kindNear, 4)) || named.at;
    return nearestSpace(world, named.at, kindNear ?? null, 4) ?? nearestSpace(world, named.at, null, 4) ?? named.at;
  }
  const from =
    world.world.places.find((each) => each.id === walk?.to)?.at ??
    world.world.places.find((each) => each.id === world.world.startId)?.at;
  const kind = SPOT_KINDS.find(([, words]) => words.test(location))?.[0];
  // nothing in the name to go by ("Ashen Gyre"): the spot the weather was last read at, out in space round it when that
  // was a planet (recheck 2027-01-02: such a spot fell back to the start place's asteroid field)
  const last = (meta.gameWeather as GameWeatherState | undefined)?.spot;
  if (!kind && last && location.trim())
    return worldClimateAt(world, last.y * world.world.width + last.x).zone === "space" || world.kit.scale !== "sector"
      ? last
      : (nearestSpace(world, last, null, 4) ?? last);
  if (
    !from ||
    !kind ||
    (worldClimateAt(world, from.y * world.world.width + from.x).zone !== "space" && world.kit.scale !== "sector")
  )
    return null;
  return nearestSpace(world, from, kind, 24);
}

/** The nearest cell round `from` (within `reach` cells) that is space, of `kind` when one is given. */
function nearestSpace(
  world: GameWorld,
  from: { x: number; y: number },
  kind: WorldSpaceGround | null,
  reach: number,
): { x: number; y: number } | null {
  const { width, height } = world.world;
  for (let r = 0; r <= reach; r++)
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const [x, y] = [from.x + dx, from.y + dy];
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const here = worldClimateAt(world, y * width + x);
        if (here.zone === "space" && (!kind || here.space === kind)) return { x, y };
      }
  return null;
}

type GameEnvironmentHoldHere = ReturnType<typeof environmentHoldAt>;

function stateOf(
  weather: WorldWeather,
  seed: number,
  minutes: number,
  hold?: GameEnvironmentHoldHere,
): GameWeatherState {
  const holdNote = hold ? environmentHoldNote(hold) : "";
  return {
    type: weather.type,
    temperature: weather.temperature,
    description: weatherDescription(weather.type, seed + Math.floor(minutes / 360), weather.zone === "space"),
    wind: weather.wind,
    visibility: weather.visibility,
    climate: {
      zone: weather.zone,
      label: WORLD_CLIMATE_LABELS[weather.zone],
      season: weather.season,
      seasonLabel: weather.seasonLabel,
      ...(weather.exotic ? { exotic: weather.exotic } : {}),
    },
    // Under a held weather the climate's "not possible" list no longer binds the Game Master.
    note: hold?.weather
      ? `Climate here: ${WORLD_CLIMATE_LABELS[weather.zone]}, ${weather.seasonLabel}. ${holdNote}`
      : [worldWeatherNote(weather), holdNote].filter(Boolean).join(" "),
    ...(hold?.light ? { light: hold.light } : {}),
    ...(hold && hold.places.length ? { held: { ...hold } } : {}),
  };
}

/**
 * The weather where the party is now. A hold the Game Master put on the place (a curse: always night,
 * always autumn, always snow) beats everything. Else `wanted` is a weather the Game Master or scene asks
 * for: fitted to the place and held for a while; without it, a weather set earlier still holds until its
 * time is up.
 */
export async function gameWeatherNow(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  options: { location?: string; wanted?: WeatherType | null; place?: string; story?: string } = {},
): Promise<GameWeatherState> {
  const time = (meta.gameTime as GameTime | undefined) ?? createInitialTime();
  const minutes = minutesOf(time);
  const { climate, seed, held, hold, where, spot } = await climateHere(
    db,
    chatId,
    meta,
    options.location ?? "",
    time.day,
    options.place,
    options.story ?? "",
  );
  const input = {
    seed,
    climate,
    day: time.day,
    hour: time.hour + time.minute / 60,
    heldSeason: hold.season ?? held,
  };
  const at = spot ? { spot } : {};
  if (hold.weather) return { ...stateOf(worldWeatherFit(input, hold.weather, true), seed, minutes, hold), ...at };
  const previous = meta.gameWeather as GameWeatherState | undefined;
  // out in space the same map cell is the same weather, whatever the story calls the spot ("the hull", "the cargo
  // bay"): stepping onto the hull restarted a debris shower's clock (space recheck 2027-01-02)
  const sameSpot =
    climate.zone === "space" && !!previous?.spot && !!spot && previous.spot.x === spot.x && previous.spot.y === spot.y;
  const standing =
    !options.wanted &&
    previous?.forced &&
    (previous.forced.where === where || sameSpot) &&
    previous.forced.until > minutes &&
    previous.forced.until - minutes <= 24 * 60
      ? previous.forced
      : null;
  const wanted = options.wanted ?? standing?.asked ?? null;
  if (!wanted) return { ...stateOf(worldWeatherAt(input), seed, minutes, hold), ...at };
  const fitted = worldWeatherFit(input, wanted);
  // out in space a kind the spot can't have is not held as its stand-in: a debris shower told in a nebula was kept as a
  // forced "clear", and the ion storm told next was refused (recheck 2027-01-02)
  if (climate.zone === "space" && fitted.type !== wanted) {
    // a storm already told here keeps going (recheck 2027-01-02: "radiation wash" told in a nebula wiped an ion storm
    // with 8 hours left)
    const still =
      previous?.forced &&
      (previous.forced.where === where || sameSpot) &&
      previous.forced.until > minutes &&
      previous.forced.until - minutes <= 24 * 60
        ? previous.forced
        : null;
    if (still) return { ...stateOf(worldWeatherFit(input, still.asked), seed, minutes, hold), ...at, forced: { ...still, where } };
    return { ...stateOf(worldWeatherAt(input), seed, minutes, hold), ...at };
  }
  return {
    ...stateOf(fitted, seed, minutes, hold),
    ...at,
    forced: {
      type: fitted.type,
      asked: wanted,
      // the same weather told again while it holds keeps its end time, or a storm retold each reply never ends
      until:
        standing?.until ??
        (previous?.forced &&
        previous.forced.asked === wanted &&
        (previous.forced.where === where || sameSpot) &&
        previous.forced.until > minutes &&
        previous.forced.until - minutes <= 24 * 60
          ? previous.forced.until
          : minutes + GAME_WEATHER_FORCED_MINUTES),
      where,
    },
  };
}

/** The weather at the map place the player's message names as the way they are going, so that the reply which lands there
 *  tells that place's sky and not the one they left (space weather recheck 2027-01-02: 27 °C of heat told on an ice
 *  colony). Null when it names none, or only where the party is. */
export async function gameWeatherAhead(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  world: GameWorld,
  said: string,
  here: string,
): Promise<string | null> {
  const text = said.toLowerCase();
  const named = world.world.places
    .filter((place) => {
      const name = place.name.toLowerCase();
      const from = name.length >= 4 && !here.toLowerCase().includes(name) ? text.indexOf(name) : -1;
      return from >= 0 && !/[\p{L}\p{N}]/u.test((text[from - 1] ?? " ") + (text[from + name.length] ?? " "));
    })
    .sort((a, b) => b.name.length - a.name.length)[0];
  if (!named) return null;
  const { gameWeather: _here, ...rest } = meta;
  const there = await gameWeatherNow(db, chatId, rest, { place: named.id, location: named.name });
  // And how long the way is: the map said 2.5 days and the reply flew it in under five hours (space playtest, 2027-01-02).
  const spot = (meta.gameWeather as GameWeatherState | undefined)?.spot;
  const from =
    worldPlaceByName(world.world, here)?.id ??
    (meta.gameWorldAt as { near?: string } | null)?.near ??
    (spot &&
      worldPlaceNearest(
        world.world.places.filter((place) => place.rank !== undefined),
        spot,
      )?.id);
  const trip =
    from && from !== named.id ? worldTrip(world, from, named.id, overworldMeans(world, meta) ?? undefined) : null;
  const way = trip
    ? ` The way there from here takes ${worldTripDays(world.kit, trip.days)}${trip.days >= 0.75 ? `: when a reply tells the whole trip, its [world: days="${Math.max(1, Math.round(trip.days))}"] and its words say so` : ""}.`
    : "";
  return `Weather at ${named.name}, for when the party gets there: ${there.type.replace(/_/gu, " ")}, ${Math.round(there.temperature)} °C. ${there.note}${way}${gameStormWarning(meta, there)}`;
}

/** The weather a fight starts in and where the story has the party: what the Game Master holds the place at,
 *  told in the very reply that starts the fight or before it, else what the chat keeps. */
export async function gameFightWeather(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
): Promise<{ weather: unknown; place?: string }> {
  const states = createGameStateStorage(db);
  const place = (await states.getLatest(chatId))?.location?.trim() || undefined;
  const held = await gameWeatherNow(db, chatId, meta, place ? { location: place } : {}).catch((err) => {
    logger.warn(err, "Game weather: could not read what holds over the fight in chat %s", chatId);
    return null;
  });
  // The weather read now at the party's place, and a storm the fight's own reply tells: the stored one can be a place
  // behind or a reply behind (recheck 2027-01-02: an ash storm told with the fight read "Clear"; a fight on an ice world
  // used the debris shower of the spot before).
  const last = (await createChatsStorage(db).listMessages(chatId).catch(() => []))
    .filter((message) => message.role === "assistant")
    .at(-1);
  const story = typeof last?.content === "string" ? last.content : "";
  let now = held;
  if (now && story) {
    const told = normalizeWeatherType(toldSpaceWeather(story) ?? toldAlienWeather(story) ?? undefined);
    const fits =
      told &&
      (now.climate?.zone === "space"
        ? !["rain", "heavy_rain", "storm", "snow", "blizzard"].includes(told)
        : !!now.climate?.exotic && ["rain", "heavy_rain", "storm", "snow", "blizzard"].includes(told));
    if (fits)
      now =
        (await gameWeatherNow(db, chatId, meta, { ...(place ? { location: place } : {}), wanted: told, story }).catch(
          () => null,
        )) ?? now;
  }
  const weather = now ?? meta.gameWeather ?? (await states.getLatestCommitted(chatId))?.weather ?? undefined;
  return { weather, ...(place ? { place } : {}) };
}

// ── Radiation dose (owner, 2027-01-02): exposure adds up and makes the party sick later; my numbers ──

/** The party's radiation dose as stored (meta gameRadiation): `dose` points, as of game day `day`. */
export interface GameRadiationDose {
  dose: number;
  day: number;
}
/** What each exposure adds: a reply told out in a flare or a radiation belt. */
const DOSE_OF: Partial<Record<string, number>> = { radiation: 2, solar_flare: 3 };
/** The dose fades by this much a game day. */
const DOSE_FADE_PER_DAY = 1;

/** The dose now, faded since it was stored. */
export function gameRadiationNow(meta: Record<string, unknown>): number {
  const stored = meta.gameRadiation as GameRadiationDose | undefined;
  if (!stored || typeof stored.dose !== "number") return 0;
  const day = (meta.gameTime as GameTime | undefined)?.day ?? stored.day;
  return Math.max(0, Math.round((stored.dose - Math.max(0, day - stored.day) * DOSE_FADE_PER_DAY) * 10) / 10);
}

/** How sick a dose makes the party: 0 none, 1 mild, 2 sick, 3 severe. */
export function gameRadiationStage(dose: number): 0 | 1 | 2 | 3 {
  return dose >= 10 ? 3 : dose >= 6 ? 2 : dose >= 3 ? 1 : 0;
}

const STAGE_LINE = [
  "",
  "The party has a mild radiation dose: some nausea and tiredness over the next day or so. It fades by itself.",
  "The party has radiation sickness: vomiting, weakness and headaches, and physical efforts come harder until it fades over some days. A medic or anti-radiation drugs ease it.",
  "The party has severe radiation sickness: hair loss, bleeding gums, fever and collapse. They need medical care soon, or they get worse.",
] as const;

/** One line for the Game Master on the party's dose, or "" when there is nothing to tell. */
export function gameRadiationLine(meta: Record<string, unknown>): string {
  const dose = gameRadiationNow(meta);
  const stage = gameRadiationStage(dose);
  return stage ? `${STAGE_LINE[stage]} (Radiation dose ${dose}; each further exposure outside in a flare or radiation adds to it.)` : "";
}

/** The dose after a reply that had the party out in this weather, or null when it added nothing. */
export function gameRadiationAfter(
  meta: Record<string, unknown>,
  weatherType: string | undefined,
  exposed: boolean,
): GameRadiationDose | null {
  const add = exposed && weatherType ? DOSE_OF[weatherType] : undefined;
  if (!add) return null;
  const day = (meta.gameTime as GameTime | undefined)?.day ?? 1;
  return { dose: Math.min(20, gameRadiationNow(meta) + add), day };
}

/** Weather worth a warning before the party reaches it: every space storm, and an alien sky's biting rain or snow. */
function warnsOf(weather: Pick<GameWeatherState, "type" | "climate">): boolean {
  if (weather.type === "clear") return false;
  if (weather.climate?.zone === "space") return true;
  return !!weather.climate?.exotic && ["rain", "heavy_rain", "storm", "snow", "blizzard"].includes(weather.type);
}

/** The line that has the party warned of a storm ahead before they reach it (owner 2027-01-02: from the ship's AI when
 *  there is one), or "" when the weather there is nothing to warn of. */
export function gameStormWarning(meta: Record<string, unknown>, there: Pick<GameWeatherState, "type" | "climate">): string {
  if (!warnsOf(there)) return "";
  const ai = shipAiOf(meta);
  const storm = there.type.replace(/_/gu, " ");
  return ai
    ? ` Before the party gets there, the ship's AI (${ai}) warns them of the ${storm} ahead and what it will do to the ship and to anyone outside: let it speak up in its own voice.`
    : ` Before the party gets there, their sensors or instruments show the ${storm} ahead: tell the warning before they arrive.`;
}

/** A line for the Game Master while a storm is where the party is and they have a ship's AI: it reports the storm. */
export function gameShipAiOnStorm(meta: Record<string, unknown>, here: Pick<GameWeatherState, "type" | "climate">): string {
  const ai = here.climate?.zone === "space" && here.type !== "clear" ? shipAiOf(meta) : null;
  return ai
    ? ` The ship's AI (${ai}) keeps watch on the ${here.type.replace(/_/gu, " ")}: when it first comes up, or the party means to go outside in it, let the AI say what it is doing to the ship and warn them in its own voice.`
    : "";
}
