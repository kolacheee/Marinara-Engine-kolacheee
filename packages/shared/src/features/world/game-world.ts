// A game's world: what a game stores (the seed, the generator version, the grounding and
// the brief, beside the setting kit) and what the Game Master is told of it. The world is made from those
// inputs once and kept as its snapshot (W11, snapshot.ts), which every read after that uses; a world with
// no snapshot (one made before W11, on a development build) is compiled from them on every read.
// ──────────────────────────────────────────────
import { WORLD_STORY_DUNGEONS_MAX, worldStoryDungeonSchema } from "./story-dungeon-schema.js";
import { worldHoldLine } from "./hold-kinds.js";
import type { WorldHold } from "./holds.js";
import { worldChronicleLine, worldTownChronicle } from "./chronicle.js";
import { worldHomesLines } from "./homes.js";
import { worldServiceLines } from "./service.js";
import { z } from "zod";
import { gameWorldKitFromMetadata, type WorldKit } from "../../schemas/world-kit.schema.js";
import { checkWorldBrief, worldBriefSchema, type WorldBrief } from "../../schemas/world-brief.schema.js";
import {
  WORLD_GENERATOR_VERSION,
  compileWorld,
  worldGeneratorReads,
  type CompiledWorld,
  type WorldPlace,
} from "./compile.js";
import { worldBeyondText } from "./beyond.js";
import {
  applyWorldEdits,
  checkWorldEdits,
  worldEditsSchema,
  worldPlaceNamed,
  type WorldEdits,
  type WorldPlaceFoes,
} from "./edits.js";
import { worldEditsFightable } from "./battlefield-maps.js";
import { WORLD_RESOURCE_WORDS } from "./land.js";
import { worldCastNow, worldCastSize, worldPersonDrive, worldPersonSheet, type WorldPerson } from "./people.js";
import { worldHistory, worldHistoryLine, worldNotablePast, worldPlacePast } from "./history.js";
import { worldFaithsAt, worldFolkAndFaithLines, worldFolkOf } from "./faiths.js";
import { worldAddedPeoples, worldPeopleLines, worldPeoples, worldPeoplesNear } from "./peoples.js";
import { worldLinkBy, worldPlaceReach, worldTravelMeans, type WorldTravelMeans } from "./overworld.js";
import { worldCityQuarter } from "./real-cities.js";
import { worldTrip } from "./sites.js";
import { worldLegendLines } from "./legend.js";
import { worldWarLines } from "./war.js";
import { worldGroupColors, worldTownColors, worldWarColorsLine } from "./group-colors.js";
import { worldWaystones, worldWaystoneWords } from "./waystones.js";
import { worldCrewLines } from "./survivors.js";
import {
  worldAddedPlace,
  worldBrewingNear,
  worldChangesLines,
  worldLedgerInstructions,
  worldNewsHere,
  worldStandingWord,
  type WorldPresent,
} from "./ledger.js";

/** How many people not yet met the Game Master is shown at once. */
const WHERE_YOU_ARE_PEOPLE = 5;
/** How many of them the world's maker may have written themselves. */
const WHERE_YOU_ARE_WRITTEN = 12;
/** At most so many people's wants and secrets a turn. */
const WHERE_YOU_ARE_DRIVES = 8;

export const WORLD_GROUNDINGS = Object.freeze(["expand", "strict"] as const);

/** Another map of a game's world (owner 2026-11-08: "how does it handle cases where the user travels long
 *  distance, let's say takes a flight from Tokyo to New York City"): made when the party first goes there,
 *  at the same scale, and kept, so going back finds it as it was. `name` is the place it was made for. */
export const worldMapSchema = z
  .object({
    id: z.string().regex(/^map-\d{1,3}$/),
    name: z.string().min(1).max(80),
    seed: z.number().int().min(0).max(0xffffffff),
    brief: worldBriefSchema,
    /** Its own hand edits (W9c), made in the editor while the party was on it. */
    edits: worldEditsSchema.optional(),
  })
  .strict();
export type WorldMapEntry = z.infer<typeof worldMapSchema>;
export const WORLD_GAME_MAPS_MAX = 12;

/** What a game stores as `gameWorld`: the inputs of its compile. */
export const gameWorldSchema = z
  .object({
    seed: z.number().int().min(0).max(0xffffffff),
    generatorVersion: z.number().int().min(1),
    grounding: z.enum(WORLD_GROUNDINGS).default("expand"),
    brief: worldBriefSchema,
    /** The hand edits kept with it, applied after the compile. */
    edits: worldEditsSchema.optional(),
    /** The world's other maps, where the party has gone past the first (worldMapSchema). */
    maps: z.array(worldMapSchema).max(WORLD_GAME_MAPS_MAX).optional(),
    /** The map the party is on: one of `maps`, else the first. */
    here: z.string().max(16).optional(),
    /** The dungeons the story put on its maps (story-dungeons.ts). */
    dungeons: z.array(worldStoryDungeonSchema).max(WORLD_STORY_DUNGEONS_MAX).optional(),
  })
  .strict();
export type GameWorldInput = z.input<typeof gameWorldSchema>;

export interface GameWorld {
  kit: WorldKit;
  seed: number;
  grounding: (typeof WORLD_GROUNDINGS)[number];
  brief: WorldBrief;
  /** The hand edits kept with it; `world` already has them applied. */
  edits?: WorldEdits;
  world: CompiledWorld;
  /** The world as compiled, before the edits and the story's own towns: the one its history and its weeks of play were made on. */
  compiled?: CompiledWorld;
  /** The generator version its recipe was made by: a world is made again as that version made it. The
   *  latest when left out. */
  generatorVersion?: number;
  /** The snapshot this world was read from: its people, history and towns are the snapshot's, never
   *  made again. */
  frozen?: import("./snapshot.js").WorldSnapshot;
  /** Which of the world's other maps this is (gameWorldSchema `maps`); the first map when left out. */
  mapId?: string;
  /** Settlements underground nobody has found (holds.ts): on no map, and known to the Game Master alone. */
  hiddenHolds?: readonly WorldHold[];
}

/** The world as compiled, before its edits: the snapshot's, or compiled now. */
export function worldPreEdit(game: GameWorld): CompiledWorld {
  return game.compiled ?? compileGameWorld({ ...game, edits: undefined });
}

// A few compiled worlds, by their inputs: a turn reads the world more than once, and the inputs never
// change in play.
const cache = new Map<string, CompiledWorld>();
const CACHE_SIZE = 8;

const cached = (key: string, make: () => CompiledWorld) => {
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  const world = make();
  cache.set(key, world);
  if (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value!);
  return world;
};

/** Compiles a world from its stored inputs and applies its edit layer, or reuses the same inputs' last
 *  compile. The compile is kept apart from the edits, so editing a world never compiles it again. */
export function compileGameWorld(input: Omit<GameWorld, "world">): CompiledWorld {
  // The recipe's own version, or the snapshot's for a world read from one.
  const version = input.generatorVersion ?? input.frozen?.generatorVersion ?? WORLD_GENERATOR_VERSION;
  const key = JSON.stringify([input.seed, input.grounding, input.kit, input.brief, version]);
  const compiled = cached(key, () =>
    compileWorld({
      seed: input.seed,
      kit: input.kit,
      brief: input.brief,
      strict: input.grounding === "strict",
      generatorVersion: version,
    }),
  );
  if (!input.edits) return compiled;
  return cached(JSON.stringify([key, input.edits]), () => applyWorldEdits(input.kit, compiled, input.edits));
}

/** The game's world, or null when it has none, or none this Engine can read. A world made by another
 *  generator version is never reshaped by this one, so it reads as no world rather than a different one. */
export function gameWorldFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
  /** The map to read: the one the party is on (`here`) when left out; "home" for the first. */
  mapId?: string,
): GameWorld | null {
  if (!metadata || metadata.gameWorld == null) return null;
  const kit = gameWorldKitFromMetadata(metadata);
  if (!kit) return null;
  const parsed = gameWorldSchema.safeParse(metadata.gameWorld);
  if (!parsed.success || !worldGeneratorReads(parsed.data.generatorVersion)) return null;
  // Another of the world's maps: made from its own brief and seed, with its own hand edits.
  const away = parsed.data.maps?.find((map) => map.id === (mapId ?? parsed.data.here));
  if (away && mapId !== "home") {
    const checked = checkWorldBrief(kit, away.brief);
    if (!checked.ok) return null;
    const inputs = {
      kit,
      seed: away.seed,
      grounding: parsed.data.grounding,
      brief: checked.brief,
      generatorVersion: parsed.data.generatorVersion,
    };
    const edits = away.edits && worldEditsFightable(away.edits).edits;
    const full = edits && worldEditIssues(inputs, edits).length === 0 ? { ...inputs, edits } : inputs;
    const compiled = compileGameWorld(inputs);
    return { ...full, world: full === inputs ? compiled : compileGameWorld(full), compiled, mapId: away.id };
  }
  const checked = checkWorldBrief(kit, parsed.data.brief);
  if (!checked.ok) return null;
  const inputs = {
    kit,
    seed: parsed.data.seed,
    grounding: parsed.data.grounding,
    brief: checked.brief,
    generatorVersion: parsed.data.generatorVersion,
  };
  // A layer that does not fit its world (one written around the editor's check) is not applied at all,
  // so what the editor's route refuses never reaches a reader by another route.
  const edits = parsed.data.edits && worldEditsFightable(parsed.data.edits).edits;
  const full = edits && worldEditIssues(inputs, edits).length === 0 ? { ...inputs, edits } : inputs;
  return { ...full, world: compileGameWorld(full), compiled: compileGameWorld(inputs) };
}

/** The other map of the world the party is on, by its id, or undefined when it is on the first. */
export function gameWorldMapHere(metadata: Record<string, unknown> | null | undefined): string | undefined {
  const stored = metadata?.gameWorld as { here?: unknown; maps?: Array<{ id?: unknown }> } | null | undefined;
  const here = typeof stored?.here === "string" ? stored.here : undefined;
  return here && Array.isArray(stored?.maps) && stored.maps.some((map) => map?.id === here) ? here : undefined;
}

/** Why an edit layer (W9c) does not fit a world, or nothing: checked against the world as compiled.
 *  Drawn people are checked by their place's cast size, since they are drawn rather than stored. */
export function worldEditIssues(inputs: Omit<GameWorld, "world" | "edits">, edits: WorldEdits): string[] {
  // Against the world as compiled, never as already edited (a game read back carries its stored layer).
  const compiled = compileGameWorld({ ...inputs, edits: undefined });
  const issues = checkWorldEdits(inputs.kit, compiled, edits, (place, parent) => {
    const settlement = place.rank !== undefined ? place : parent;
    return settlement?.rank !== undefined ? worldCastSize(place, settlement) : 0;
  });
  for (const { name, leads } of edits.addedPeople ?? [])
    if (leads && !inputs.brief.groups.some((group) => group.name === leads))
      issues.push(`"${name}": no group "${leads}" to lead.`);
  return issues;
}

/** The world's place by the name the Game Master used, ignoring case and spacing, or by a name it went
 *  by before a hand edit renamed it. */
export function worldPlaceByName(world: CompiledWorld, name: string | undefined): WorldPlace | undefined {
  const place = worldPlaceNamed(world.places, name);
  // New York is a state and the city in it: the story means the city.
  if (place && place.rank === undefined) {
    const city = worldPlaceNamed(
      world.places.filter((each) => each.rank !== undefined),
      name,
    );
    if (city) return city;
  }
  return place ?? worldCityOfQuarter(world, name);
}

/** The real city a name is a well-known quarter of ("Pilsen" for Chicago), when just one on the map has it. */
function worldCityOfQuarter(world: CompiledWorld, name: string | undefined): WorldPlace | undefined {
  if (!name?.trim()) return undefined;
  const cities = world.places.filter((place) => place.rank !== undefined && worldCityQuarter(place.name, name));
  return cities.length === 1 ? cities[0] : undefined;
}

/** "Cut Strings, bandits with cudgels, led by Kelda Rafter". */
export const worldPlaceFoesWords = (foes: WorldPlaceFoes) => `${foes.who}${foes.boss ? `, led by ${foes.boss}` : ""}`;

/** A place of a settlement that lies past its walls (a cave, a shrine a day's walk out). */
export const worldOutInTheLand = (place: WorldPlace, settlement: WorldPlace) =>
  place !== settlement &&
  // (a quarter of a real city is in the city, wherever the map drew it)
  !worldCityQuarter(settlement.name, place.name) &&
  (!!place.dungeon ||
    Math.hypot(place.at.x - settlement.at.x, place.at.y - settlement.at.y) > worldPlaceReach(settlement));

/**
 * A place tag's name, read against the world: undefined when the world does not list it, else the
 * world's own name for it and its size. A place inside a settlement has its settlement's size, and a
 * place above the settlements (a province, a system) has none, as the road and the wilds have none.
 * The size is the kit's, or, given the ladder a ruleset's market declares, the place on that ladder at
 * the same height, so a world's capital is the market's biggest place. A place the story added is read as a place inside the world place it was added in.
 */
export function worldPlaceForTag(
  game: GameWorld,
  name: string,
  ladder?: ReadonlyArray<{ id: string }>,
  present?: WorldPresent,
): { name: string; size?: string } | undefined {
  const { kit, world } = game;
  const listed = worldPlaceByName(world, name);
  const added = listed || !present ? undefined : worldAddedPlace(game, present, name);
  const place = listed ?? added?.within;
  if (!place) return undefined;
  // A quarter of a real city goes by its own name.
  const named = added?.place.name ?? (worldCityQuarter(place.name, name) ? name.trim() : place.name);
  // The settlement it is in: itself, or the nearest place up that is one (none above the settlements).
  let settlement: WorldPlace | undefined = place;
  while (settlement && settlement.rank === undefined) {
    const up: string | null = settlement.parentId;
    settlement = up ? world.places.find((each) => each.id === up) : undefined;
  }
  // Out in the land it has no market of its settlement's size (Sonnet wuxia playtest, 2026-12-25: a ruined shrine half a
  // day out was tagged a county seat).
  if (!settlement || worldOutInTheLand(place, settlement)) return { name: named };
  if (!ladder) return { name: named, size: settlement.size };
  const top = Math.max(1, kit.sizes.length - 1);
  // Rounded down, so only the world's own top places reach the market's biggest.
  const at = Math.floor((settlement.rank! * (ladder.length - 1)) / top);
  return { name: named, size: ladder[Math.min(ladder.length - 1, Math.max(0, at))]!.id };
}

/** The place in force: where the game's map has the party, when the map's location is
 *  one of the world's places (an atlas made from the world), else the last place the replies named. Its
 *  size is read as an answered place tag reads it, on the market's ladder when there is one. */
export function worldPlaceInForce(
  game: GameWorld | null | undefined,
  named: { name?: string; size?: string } | null,
  mapLocationId: string | null | undefined,
  ladder?: ReadonlyArray<{ id: string }>,
): { name?: string; size?: string } | null {
  const onMap = game && mapLocationId ? game.world.places.find((place) => place.id === mapLocationId) : undefined;
  return onMap ? (worldPlaceForTag(game!, onMap.name, ladder) ?? { name: onMap.name }) : named;
}

/** A size word (id or label, any case) on the kit's own ladder, for a world without a market. */
export function worldKitSize(kit: WorldKit, word: string): { id: string } | undefined {
  const key = word.trim().toLowerCase();
  return kit.sizes.find((size) => size.id === key || size.label.toLowerCase() === key);
}

// What the Game Master is told

/** How a group's colors (group-colors.ts) are told. */
const WORN_AS = {
  uniform: "Its people are in uniform:",
  livery: "Its people wear its colors:",
  mark: "Its people know each other by a sash, scarf or patch of",
};
const labelOf = (entries: ReadonlyArray<{ id: string; label: string }>, id: string | undefined) =>
  entries.find((entry) => entry.id === id)?.label ?? id ?? "";
const plural = (word: string) => (/s$/i.test(word) ? word : `${word}s`);
/** The kit's word for a day, for several days. */
export const worldDayPlural = plural;

/** How long ago, in the kit's own word for a day. */
export function worldDaysAgo(kit: WorldKit, count: number): string {
  if (count <= 0) return "Today";
  return `${count} ${count === 1 ? kit.calendar.day : plural(kit.calendar.day)} ago`;
}

/** How long a trip takes, in the kit's own word for a day. */
export function worldTripDays(kit: WorldKit, count: number): string {
  const day = kit.calendar.day;
  const hours = Math.round(count * 24);
  if (hours < 1) return "under an hour";
  if (hours < 24) return `about ${hours} ${hours === 1 ? "hour" : "hours"}`;
  const rounded = Math.round(count * 2) / 2;
  return `about ${rounded} ${rounded === 1 ? day : plural(day)}`;
}

/** Lines written before the world's maker renamed its places, with the names they have now: a people was still found
 *  "beyond Rustpit" in a world whose Rustpit had become Dry Fork (Sonnet builder playtest, 2027-01-01). */
function renamed(world: CompiledWorld, lines: string[]): string[] {
  const now = world.places.flatMap((place) => (place.aliases ?? []).map((alias) => [alias, place.name] as const));
  const taken = new Set(world.places.map((place) => place.name.toLowerCase()));
  return now.reduce(
    (told, [alias, name]) =>
      taken.has(alias.toLowerCase())
        ? told
        : told.map((line) =>
            line.replace(
              new RegExp(`(?<![\\p{L}\\p{N}])${alias.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}(?![\\p{L}\\p{N}])`, "gu"),
              () => name,
            ),
          ),
    lines,
  );
}

/** A realm, a region or a star system that only holds the maker's settlements, in a world of only what they wrote: it has
 *  a name nobody asked for, so it is neither told nor offered (Sonnet builder playtest, 2027-01-01). */
export function worldPlaceUnasked(game: Pick<GameWorld, "kit" | "edits">, place: WorldPlace): boolean {
  return (
    game.edits?.onlyMade === true &&
    !place.named &&
    !place.byHand &&
    place.depth < game.kit.layers.findIndex((layer) => layer.settlements) &&
    !game.edits.places?.some((each) => each.id === place.id)
  );
}

function describe({ kit, edits }: GameWorld, place: WorldPlace, present?: WorldPresent): string {
  // A place renamed by hand says what it was called, so earlier narration still reads; never as a fact of the world,
  // for most were renamed while the world was made (Sonnet builder playtest, 2027-01-01).
  // In a world of only what its maker wrote, the old names were nobody's.
  const once = place.aliases?.length && !edits?.onlyMade ? `; older messages may say ${place.aliases.join(", ")}` : "";
  const layer = labelOf(kit.layers, place.layer);
  if (place.size === undefined) return `${place.name} (${layer}${once})`;
  const state = place.abandoned
    ? "abandoned, in ruins"
    : present?.ruined.includes(place.id)
      ? "in ruins"
      : (present?.prosperity[place.id] ?? place.prosperity);
  return `${place.name} (${labelOf(kit.sizes, place.size)}, ${state}${once})`;
}

/** A world its maker set as cozy (`edits.cozy`), as the Game Master is told of it. */
const WORLD_COZY_TEXT = `- This is a cozy world. Never start a fight or an ambush. Nobody is killed or badly hurt, nobody carries a weapon, and there is no war. Trouble is everyday trouble: a quarrel, a shortage, a lost thing, bad weather, a secret, a deadline. It is solved with talk, work, kindness or cleverness. This comes before the rules on danger and violence.`;

/** The fixed part, for the cached system prompt: the premise, the outer places, the biggest settlements. */
export function worldOverviewPromptText(game: GameWorld): string {
  const { kit, brief, world } = game;
  const history = worldHistory(game);
  const settlementsDepth = kit.layers.findIndex((layer) => layer.settlements);
  const outer = world.places.filter(
    (place) => place.depth < settlementsDepth && place.depth <= 1 && !worldPlaceUnasked(game, place),
  );
  const biggest = world.places
    .filter((place) => place.depth === settlementsDepth)
    .sort((a, b) => b.rank! - a.rank! || a.id.localeCompare(b.id))
    .slice(0, 6);
  const lines = [
    `<world_places>`,
    `This world was created before play began. Its places exist and keep their names.`,
    ...(brief.earth
      ? [
          `- This is the real Earth, around ${brief.earth.area || "the starting place"}${
            brief.earth.year !== undefined
              ? `, in the year ${brief.earth.year < 0 ? `${-brief.earth.year} BC` : brief.earth.year}`
              : ", in the present day"
          }: its countries, cities, rivers and land are the real ones, and its past is the real past.`,
        ]
      : []),
    `- Now: ${brief.premise}`,
    ...(game.edits?.cozy ? [WORLD_COZY_TEXT] : []),
    ...(outer.length ? [`- ${outer.map((place) => describe(game, place)).join("; ")}.`] : []),
    `- Biggest places: ${biggest.map((place) => describe(game, place)).join("; ")}.`,
    // Another of the world's maps (a journey off the first): the first is still there to go back to.
    ...(game.mapId
      ? [
          `- The party has travelled off the world's first map to this one; the places of the first map are still there, and a place tag naming one of them takes the party back.`,
        ]
      : []),
    // The land past the map's edges, so the world does not end there.
    ...[worldBeyondText(game)].filter(Boolean),
    ...brief.groups.slice(0, 8).map((group) =>
      [
        `- ${group.name} (${labelOf(kit.groupKinds, group.kind)}${group.seat ? `, at ${worldPlaceNamed(world.places, group.seat)?.name ?? group.seat}` : ""}${
          history.leaders[group.name]?.name ? `, led by ${history.leaders[group.name]!.name}` : ""
        })`,
        group.note ? `: ${group.note}` : ".",
        ...[worldGroupColors(game, group.name)].map((colors) =>
          colors ? ` ${WORN_AS[colors.wear]} ${colors.words}.` : "",
        ),
        group.hidden ? " Ordinary people do not know it exists." : "",
        // (the setting's own people of it, and the ground it holds: the owner, 2027-01-02)
        group.members?.length ? ` Its people include ${group.members.slice(0, 6).join(", ")}.` : "",
        group.base ? ` It holds ${group.base}.` : "",
        group.allies.length ? ` Allies: ${group.allies.join(", ")}.` : "",
        group.rivals.length ? ` Rivals: ${group.rivals.join(", ")}.` : "",
      ].join(""),
    ),
    ...(() => {
      // An Earth world's real past is told in its own towns only: the Game Master knows the rest.
      const past = worldNotablePast({ ...history, events: history.events.filter((event) => !event.real) });
      return past.length ? [`- The past:`, ...past.map((event) => `  - ${worldHistoryLine(event)}`)] : [];
    })(),
    // The setting's own cultures and faiths, mostly from the player's lore.
    ...worldFolkAndFaithLines(world, brief),
    ...(() => {
      // Generator 9: the peoples who are not human, one line each; their rules come with the places near them.
      // In a world of only what its maker wrote, only the maker's, in the maker's words (Sonnet builder playtest,
      // 2027-01-01: three invented peoples of the sea were told beside the one it had).
      if (game.edits?.onlyMade)
        return brief.peoples.length
          ? [
              `- Not human:`,
              ...brief.peoples.map(
                (people) =>
                  `  - ${[people.name, people.kind].filter(Boolean).join(", ")}${[
                    people.form,
                    people.note,
                    people.want && `They want ${people.want}`,
                  ]
                    .filter((each): each is string => !!each)
                    .map((each) => `. ${each.replace(/\.$/u, "")}`)
                    .join("")}.`,
              ),
            ]
          : [];
      const peoples = worldPeoples(kit, world, brief.peoples);
      return peoples.length
        ? [
            `- Not human:`,
            ...renamed(
              world,
              peoples.flatMap((people) => worldPeopleLines(people, false).map((line) => `  ${line}`)),
            ),
          ]
        : [];
    })(),
    // Places the setting holds outside nature from the first day (environment.ts), as LASTING ENVIRONMENTS.
    ...((brief.environments ?? []).length
      ? [
          `- Held outside nature since the world began (you may let a hold go in the story with [environment: ... release]):`,
          ...(brief.environments ?? []).map((each) => {
            const parts = [
              each.weather ? `the weather always ${each.weather.replace(/_/g, " ")}` : "",
              each.season ? `always ${each.season}` : "",
              each.light
                ? each.light === "dark"
                  ? "always night"
                  : each.light === "dusk"
                    ? "always dusk"
                    : "the sun never sets"
                : "",
            ].filter(Boolean);
            return `  - ${each.place === "world" ? "The whole world" : each.place}: ${parts.join(", ")}${each.note ? ` (${each.note})` : ""}.`;
          }),
        ]
      : []),
    `To recall the past of a place or group not shown here, write [history: place="Name"] or [history: group="Name"]; the answer comes with your next turn.`,
    worldLedgerInstructions(game),
    `Use these places and names. When the party goes somewhere, say where with [place: name="..."], using a name from this world when it is one; a place this world does not list (a farmhouse, a camp, a ship) gets a name of its own. When the party sets out for another settlement in the story and the scene stops on the way, name the road by its end, [place: name="The road to ..."], with the days walked: the map moves the party along it. In a large city, the city's name alone does not say where the party is: name the neighborhood, street or building of the scene instead, from the game's first scene on.`,
    `</world_places>`,
  ];
  return lines.join("\n");
}

/** The river and the resources by a settlement (generator 7), for the GM: what it lives by. */
export function worldLandLines(world: GameWorld["world"], place: WorldPlace): string[] {
  if (!world.rivers && !world.resources) return [];
  const lines: string[] = [];
  const near = (x: number, y: number, reach: number) =>
    Math.max(Math.abs(x - place.at.x), Math.abs(y - place.at.y)) <= reach;
  let river = 0;
  for (const each of world.rivers ?? [])
    each.path.forEach((cell, index) => {
      if (near(cell % world.width, Math.floor(cell / world.width), 1)) river = Math.max(river, each.width[index] ?? 1);
    });
  if (river) lines.push(`- ${river >= 5 ? "On a great river" : river >= 3 ? "On a river" : "Beside a stream"}.`);
  const kinds = [
    ...new Set((world.resources ?? []).filter((each) => near(each.at.x, each.at.y, 2)).map((each) => each.kind)),
  ];
  if (kinds.length) lines.push(`- Nearby: ${kinds.map((kind) => WORLD_RESOURCE_WORDS[kind]).join(", ")}.`);
  return lines;
}

/** What the people the maker wrote want and hide, for those the party has met here, those who travel with it and those
 *  the scene names. Whoever is told in full above (`told`) is left out. */
function worldDriveLines(
  game: GameWorld,
  at: Parameters<typeof worldWhereYouAreText>[1],
  homeId: string | null,
  told: ReadonlySet<string>,
): string[] {
  const party = new Set((at.party ?? []).map((name) => name.trim().toLowerCase()));
  const said = (at.said ?? []).join("\n");
  const parentOf = (id: string) => game.world.places.find((place) => place.id === id)?.parentId;
  const found: Array<{ person: WorldPerson; rank: number }> = [];
  for (const { id, placeId, wants, secret } of game.edits?.addedPeople ?? []) {
    if ((!wants && !secret) || told.has(id)) continue;
    const person = worldCastNow(game, placeId, at.present).find((each) => each.id === id);
    if (!person) continue;
    const local = homeId !== null && (placeId === homeId || parentOf(placeId) === homeId);
    const rank = textNames(said, person.name) ? 0 : party.has(person.name.toLowerCase()) ? 1 : 2;
    if (rank < 2 || (local && at.met?.has(id))) found.push({ person, rank });
  }
  if (!found.length) return [];
  return [
    `- What drives these people. For you only: play it, let the player find it out by what they do, and never state a secret outright before it comes out in the story:`,
    ...found
      .sort((a, b) => a.rank - b.rank)
      .slice(0, WHERE_YOU_ARE_DRIVES)
      .map(({ person }) => `  - ${person.name}: ${worldPersonDrive(person)}`),
  ];
}

/** Whether a text names somebody, by their whole name. */
const textNames = (text: string, name: string): boolean =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}\\p{N}])`, "iu").test(text);

/** The changing part, for the per-turn reminder: where the party is, and where it can go from there,
 *  as the story has left the world (`present`). */
export function worldWhereYouAreText(
  game: GameWorld,
  at: {
    place?: WorldPlace;
    name?: string;
    met?: ReadonlySet<string>;
    present?: WorldPresent;
    /** Who travels with the party, by name, and what was last said: whose wants and secrets are told wherever they are. */
    party?: readonly string[];
    said?: readonly string[];
    /** What the party can travel by; on foot and by the setting's open ways where it is not said. */
    means?: WorldTravelMeans | null;
  },
): string {
  const { kit, world, brief } = game;
  const present = at.present;
  const byId = new Map(world.places.map((place) => [place.id, place]));
  // A place the story added is told as a place inside the world place it was added in.
  const added = !at.place && at.name && present ? worldAddedPlace(game, present, at.name) : undefined;
  const place = at.place ?? added?.within;
  const lines = [`<where_you_are>`];
  const changes = present ? worldChangesLines(game, present) : [];
  if (!place) {
    lines.push(
      `The party is at ${at.name ?? "an unnamed place"}, which this world does not list.`,
      ...worldDriveLines(game, at, null, new Set()),
      ...changes,
    );
    lines.push(`</where_you_are>`);
    return lines.join("\n");
  }
  const chain: WorldPlace[] = [];
  for (
    let up = place.parentId ? byId.get(place.parentId) : undefined;
    up;
    up = up.parentId ? byId.get(up.parentId) : undefined
  ) {
    if (!worldPlaceUnasked(game, up)) chain.push(up);
  }
  const around = added ? [place, ...chain] : chain;
  // A tomb two hours out was told as in the oasis and as two hours from it at once (Sonnet builder playtest, 2027-01-02).
  const byIt = !added && around[0]?.rank !== undefined && worldOutInTheLand(place, around[0]) ? around[0] : undefined;
  lines.push(
    `The party is in ${added ? added.place.name : describe(game, place, present)}${
      byIt ? `, out in the land by ${describe(game, byIt, present)} and not in it` : ""
    }${
      around.length > (byIt ? 1 : 0)
        ? `, in ${around
            .slice(byIt ? 1 : 0)
            .map((each) => describe(game, each, present))
            .join(", ")}`
        : ""
    }.`,
  );
  // (Sonnet wasteland playtest, 2026-12-23: asked for work in a shop, the party was put back on the highway to another
  // town and ambushed there)
  if (place.rank !== undefined)
    lines.push(
      `- They have arrived and are there now. The scene plays in ${place.name} until the player leaves it: don't put them back on the road or in another settlement.`,
    );
  if (place.tags.length) lines.push(`- Known for: ${place.tags.map((tag) => labelOf(kit.placeTags, tag)).join(", ")}.`);
  if (place.note) lines.push(`- ${place.note}`);
  if (place.sells?.length) lines.push(`- For sale here: ${place.sells.map((good) => good.name).join(", ")}.`);
  if (place.foes)
    lines.push(
      `- Enemies hold this place: ${worldPlaceFoesWords(place.foes)}. Use these, and make up no other enemies and no other leader for it. Once the party has beaten or driven them out, they are gone.`,
    );
  if (place.hold && place.rank !== undefined) lines.push(`- ${worldHoldLine(place)}`);
  if (place.rank === undefined && game.edits?.maps?.some((map) => map.place === place.id))
    lines.push(
      `- Its inside has a map that the player walks through, with its own rooms, doors, chests and enemies. Don't invent a different layout.`,
    );
  lines.push(
    ...worldLandLines(
      world,
      place.rank !== undefined ? place : (chain.find((each) => each.rank !== undefined) ?? place),
    ),
  );
  // Whose people live here, and what they believe.
  const folk = worldFolkOf(world, brief, place);
  if (folk) lines.push(`- Its people: ${folk.name}${folk.note ? `, ${folk.note.replace(/\.$/, "")}` : ""}.`);
  const faiths = worldFaithsAt(world, brief, place);
  for (const faith of faiths.holy)
    lines.push(`- Holy to ${faith.name}${faith.note ? `: ${faith.note.replace(/\.$/, "")}` : ""}.`);
  const kept = faiths.kept.filter((faith) => !faiths.holy.includes(faith));
  if (kept.length) lines.push(`- They keep ${kept.map((faith) => faith.name).join(" and ")}.`);
  // Who keeps it now, and its past (worldgen W3), told for the settlement it is in.
  const history = worldHistory(game);
  const home = place.rank !== undefined ? place : chain.find((each) => each.rank !== undefined);
  if (home) {
    const keeper = (present ?? history).keepers[home.id];
    const leader = keeper ? (present ?? history).leaders[keeper]?.name : undefined;
    const standing = keeper !== undefined ? present?.standing[keeper] : undefined;
    if (keeper) {
      lines.push(
        `- Controlled by ${keeper}${leader ? `, led by ${leader}` : ""}${
          standing !== undefined ? `; the party is ${worldStandingWord(standing)} with them` : ""
        }.`,
      );
    }
    const guards = worldTownColors(game, present ?? null, home.id);
    if (guards && !game.edits?.onlyMade)
      lines.push(`- Its guards wear ${guards.words}${guards.of === keeper ? "" : `, the colors of ${guards.of}`}.`);
    // After the fall: the survivor groups that hold it, as the world has them now (survivors.ts).
    if (present?.crews) lines.push(...worldCrewLines(present, home.id));
    // Generator 9: the peoples who live nearby, the nearest in full.
    // The ones the story brought in are among them, with their own past.
    const peoples = [
      ...worldPeoples(kit, world, brief.peoples),
      ...worldAddedPeoples(
        kit,
        world,
        brief.peoples,
        (present?.peoples ?? []).map((people) => ({ ...people, allies: [], rivals: [] })),
      ),
    ];
    // (whom the maker never wrote stays out: the generated ones have a spokesman of their own)
    (game.edits?.onlyMade ? [] : worldPeoplesNear(peoples, home))
      .slice(0, 2)
      .forEach((people, index) => lines.push(...renamed(world, worldPeopleLines(people, index === 0, peoples))));
    const past = worldPlacePast(history, home, 4);
    if (past.length) lines.push(`- Its past: ${past.map(worldHistoryLine).join(" ")}`);
    // What its past still leaves in the town (the chronicle).
    const chronicle = worldTownChronicle(game, home.id, present);
    const felt = chronicle ? worldChronicleLine(chronicle) : undefined;
    if (felt) lines.push(`- ${felt}`);
    // The players' own homes: here first, then the rest.
    lines.push(
      ...worldHomesLines(
        present?.homes,
        home.id,
        (id) => byId.get(id)?.name,
        undefined,
        present?.day,
        present?.service?.map((each) => each.group),
      ),
      ...worldServiceLines(present?.service, present?.day),
    );
    // What the party has done here, latest last.
    const done = [home.id, ...(place.id !== home.id ? [place.id] : []), ...(added ? [added.place.id] : [])].flatMap(
      (id) => present?.done[id] ?? [],
    );
    if (done.length) lines.push(`- Since play began: ${done.slice(-3).join(" ")}`);
  }
  // Where it goes from here: the settlement's links (or its town's, for a place inside one).
  const settlement = place.size !== undefined ? place : chain.find((each) => each.size !== undefined);
  const means = at.means === undefined ? worldTravelMeans(kit, []) : at.means;
  const inside = [
    ...world.places.filter((each) => each.parentId === (settlement ?? place).id),
    ...(present?.places ?? []).filter((each) => each.parentId === (settlement ?? place).id),
  ];
  // Its caves and ruins stand days off as often as at its walls (Sonnet wuxia playtest, 2026-12-25: listed inside, a
  // cave three days out was told as "past the salt pans by the harbour").
  const out = settlement
    ? inside.filter((each) => byId.has(each.id) && worldOutInTheLand(each as WorldPlace, settlement))
    : [];
  const within = inside.filter((each) => !out.includes(each) && each.id !== place.id);
  // What its maker says of a place inside it is told with its name.
  const told = (each: (typeof inside)[number]) => {
    const own = byId.get(each.id);
    if (!own || !(own.byHand || own.sells || game.edits?.places?.some((edit) => edit.id === own.id && edit.note)))
      return each.name;
    const parts = [
      own.note?.replace(/\.$/u, ""),
      own.sells?.length ? `sells ${own.sells.map((good) => good.name).join(", ")}` : undefined,
    ].filter(Boolean);
    return parts.length ? `${each.name} (${parts.join("; ")})` : each.name;
  };
  if (within.length)
    lines.push(
      `- ${settlement && settlement.id !== place.id ? `Also in ${settlement.name}` : "Inside it"}: ${within.map(told).join(", ")}.`,
    );
  const others = out.filter((each) => each.id !== place.id);
  if (others.length)
    lines.push(
      `- Out in the land by ${settlement!.id === place.id ? "it" : settlement!.name}, a journey away and not inside it: ${others
        .map((each) => {
          const days = worldTrip(game, settlement!.id, each.id, means)?.days;
          const foes = byId.get(each.id)?.foes;
          const about = [
            ...(days ? [worldTripDays(kit, days)] : []),
            ...(foes ? [`enemies there: ${worldPlaceFoesWords(foes)}`] : []),
          ];
          return `${each.name}${about.length ? ` (${about.join("; ")})` : ""}`;
        })
        .join(", ")}.`,
    );
  if (settlement) {
    const routes = world.links
      .filter((link) => link.from === settlement.id || link.to === settlement.id)
      .map((link) => ({
        other: byId.get(link.from === settlement.id ? link.to : link.from)!,
        link,
        // As the party travels: a walk of eight days was told as seven hours by car (Sonnet builder playtest, 2027-01-01).
        by: (means && worldLinkBy(link, means)) ?? link,
      }))
      .sort((a, b) => a.by.days - b.by.days);
    if (routes.length) {
      lines.push(
        `- From ${byIt ? settlement.name : "here"}: ${routes
          .map(
            ({ other, by: link }) =>
              `${describe(game, other, present)}, ${worldTripDays(kit, link.days)} by ${labelOf(kit.travel, link.way)}`,
          )
          .join("; ")}.`,
      );
      // (fork) The player's fast travel takes only what the party has: the Game Master gives the item.
      const gated = [...new Set(routes.map(({ link }) => link.way))]
        .map((id) => kit.travel.find((way) => way.id === id))
        .filter((way) => way?.needs?.length);
      if (gated.length)
        lines.push(
          `- The player's own travel goes ${gated.map((way) => `by ${way!.label} only with ${way!.needs!.join(" / ")} in the party's inventory`).join("; ")}. When the story gives the party one (bought, lent, won), or says it already has one of its own, add it to the inventory with that word in its name ("Freighter Second Wind", with no comma); someone who takes them there you play out yourself.`,
        );
    }
  }
  // The stones and gates the player travels by (fork): untold, the Game Master said there was none (space playtest).
  const stones = settlement ? worldWaystones(game).filter((stone) => stone.town) : [];
  if (stones.length > 1 && stones.some((stone) => stone.town === settlement!.id)) {
    const others = stones.filter((stone) => stone.town !== settlement!.id);
    lines.push(
      `- A ${worldWaystoneWords(game)!.town} stands here; for a toll it takes travellers to the one at ${others
        .slice(0, 6)
        .map((stone) => byId.get(stone.town!)!.name)
        .join(", ")}${others.length > 6 ? " and others" : ""}. The player can use it at any time.`,
    );
  }
  if (present)
    lines.push(
      ...worldWarLines(game, present, home?.id),
      ...worldWarColorsLine(game, present),
      ...worldLegendLines(game, present, home?.id),
    );
  // The living world: the news that has reached here, and what is brewing near it.
  if (present) {
    const news = worldNewsHere(game, present, home?.id);
    if (news.length) {
      lines.push(
        `- News that has reached here, newest first:`,
        ...news.map(
          ({ news: each, ago, rumour }) => `  - ${worldDaysAgo(kit, ago)}${rumour ? ", a rumour" : ""}: ${each.text}`,
        ),
      );
    }
    for (const { pending, weeks, ripe, here, heard } of worldBrewingNear(game, present, home?.id)) {
      const [a, b] = pending.groups;
      if (here && ripe && !pending.held) {
        lines.push(
          `- About to happen here [${pending.id}]: ${a} and ${b} are close to fighting over this place. Play it out in the scene, and record how it ends.`,
        );
        continue;
      }
      lines.push(
        `- Brewing [${pending.id}]: tension between ${a} and ${b}, for ${weeks} ${weeks === 1 ? "week" : "weeks"}${
          pending.held ? ", held" : ripe ? "; it could come to blows any week" : ""
        }${heard ? "" : " (the party has not heard of it)"}.`,
      );
    }
  }
  // The people here not met yet, so someone new in the scene is one of them, not a name
  // the model reaches for.
  const strangers = worldCastNow(game, place.id, present).filter((person) => person.named && !at.met?.has(person.id));
  // Whom the maker put into a building: told in the town with where they are, and in the building itself.
  const insideOf = (person: { placeId: string; at?: string }) => {
    const where = byId.get(person.at ?? person.placeId);
    return where?.parentId && (where.parentId === place.id || where.id === place.id) ? where : undefined;
  };
  for (const added of game.edits?.addedPeople ?? []) {
    if (!insideOf(added) || at.met?.has(added.id) || strangers.some((each) => each.id === added.id)) continue;
    const person = worldCastNow(game, added.placeId, present).find((each) => each.id === added.id && each.named);
    if (person) strangers.push(person);
  }
  // Everybody the world's maker wrote first: the story is about them, not about whoever was drawn beside them.
  const written = strangers.filter((person) => person.byHand).slice(0, WHERE_YOU_ARE_WRITTEN);
  const unmet = [...written, ...strangers.filter((person) => !person.byHand)].slice(
    0,
    Math.max(WHERE_YOU_ARE_PEOPLE, written.length),
  );
  if (unmet.length) {
    lines.push(
      `- People here the party has not met. When someone new comes into the scene, make it one of them, by their full name:`,
      ...unmet.map((person) => {
        const where = person.byHand ? insideOf(person) : undefined;
        return `  - ${person.name}${where && where.id !== place.id ? ` (at ${where.name})` : ""}: ${worldPersonSheet(kit, person)}`;
      }),
    );
  }
  lines.push(
    ...worldDriveLines(game, at, home?.id ?? place.id, new Set(unmet.map((person) => person.id))),
    ...changes,
    `</where_you_are>`,
  );
  return lines.join("\n");
}
