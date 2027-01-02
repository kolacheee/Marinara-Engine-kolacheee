// The model's part of a world: reading the player's lore for canon places, and writing
// the brief, what else exists, in the setting kit's words. Code lays the world out from both. Canon is
// fixed: whatever the model writes, the canon places are put back exactly as they were read.
import {
  WEATHER_TYPES,
  WORLD_BRIEF_LIMITS,
  WORLD_CHANGE_KINDS,
  WORLD_PEOPLE_ARCHETYPES,
  WORLD_PEOPLE_TEMPERS,
  WORLD_SETTLEMENTS,
  checkWorldBrief,
  withWorldCanon as withCanon,
  worldBriefSchema,
  worldBriefDeepestLayer,
  type WorldBrief,
  type WorldBriefEvent,
  type WorldBriefPlace,
  type WorldCanonMore,
  type WorldKit,
} from "@marinara-engine/shared";
import { isRecord } from "../../utils/large-json.js";

/** The kit's words the model needs, as a compact list rather than the whole kit. */
export function kitWords(kit: WorldKit): string {
  const deepest = worldBriefDeepestLayer(kit);
  return [
    `Setting: ${kit.label}. ${kit.summary}`,
    `Layers, outermost first (id: word): ${kit.layers
      .slice(0, deepest + 1)
      .map((layer) => `${layer.id}: ${layer.label}${layer.settlements ? " (the settlements, which have a size)" : ""}`)
      .join("; ")}`,
    `Sizes, smallest first (id: word): ${kit.sizes.map((size) => `${size.id}: ${size.label}`).join("; ")}`,
    `Place tags (id: word): ${kit.placeTags.map((tag) => `${tag.id}: ${tag.label}`).join("; ") || "none"}`,
    `Kinds of group (id: word): ${kit.groupKinds.map((kind) => `${kind.id}: ${kind.label}`).join("; ")}`,
    `Cultures (id: word, naming): ${kit.cultures.map((culture) => `${culture.id}: ${culture.label}, ${culture.naming}`).join(" | ")}`,
  ].join("\n");
}

const PLACE_NAMES_RULE = `- "placeNames": for each culture id, a list of 40 to 120 names for the places code draws (towns, but also the countries, states or regions above them, so most names must work for either), {"culture": id, "names": [...]}, sounding like that culture, as its naming note describes. Names are new: not names already used in "places", not famous names from well-known fiction, and never the same few names models reach for.`;

export const TEXT_RULE = `No text may contain line breaks, square brackets or angle brackets.`;

export function languageRule(language: string | undefined): string[] {
  const value = language?.trim();
  return value && value.toLowerCase() !== "english"
    ? [`- Write every name, note and the premise in ${value}. Keep keys and ids in English.`]
    : [];
}

export interface WorldBriefWritingInput {
  kit: WorldKit;
  genre: string;
  setting: string;
  tone: string;
  playerGoals?: string;
  language?: string;
  /** Places read from the player's lore, which the brief keeps exactly. */
  canon?: WorldBriefPlace[];
  /** Dated events read from the player's lore, which the brief keeps exactly. */
  canonEvents?: WorldBriefEvent[];
  /** Groups, peoples, cultures and faiths read from the player's lore, which the brief keeps exactly. */
  canonMore?: WorldCanonMore;
  /** Strict: the lore's places and nothing invented beside them. */
  strict?: boolean;
  /** The Earth seed: the world is the real Earth, its map drawn from the real places the brief names. */
  earth?: { year?: number };
}

/** The most settlements a small world may have, or null for one with room for any the setting names. */
const fewSettlements = (kit: WorldKit) =>
  kit.scale === "site" || kit.scale === "town" ? WORLD_SETTLEMENTS[kit.scale][1] : null;

/** What the model wrote with no more settlements than a small world has: where the game starts stays, and then the
 *  first ones named. The lore's own are never left out. */
function withFewSettlements(kit: WorldKit, data: Record<string, unknown>, canon: WorldBriefPlace[]) {
  const most = fewSettlements(kit);
  const layer = kit.layers.find((each) => each.settlements)?.id;
  if (!most || !Array.isArray(data.places)) return data;
  const lore = new Set(canon.map((place) => place.name.toLowerCase()));
  const places = data.places.filter(isRecord);
  const isLore = (place: Record<string, unknown>) => lore.has(String(place.name).toLowerCase());
  const settlements = places.filter((place) => place.layer === layer);
  const keep = new Set(
    [...settlements]
      .sort((a, b) => +isLore(b) - +isLore(a) || +(b.start === true) - +(a.start === true))
      .filter((place, at) => at < most || isLore(place)),
  );
  return { ...data, places: places.filter((place) => place.layer !== layer || keep.has(place)) };
}

export function buildWorldBriefPrompt(input: WorldBriefWritingInput): { system: string; user: string } {
  const canon = input.canon ?? [];
  const canonEvents = input.canonEvents ?? [];
  const kindsOn = WORLD_CHANGE_KINDS.filter((kind) => input.kit.change.kinds[kind].on);
  const most = fewSettlements(input.kit);
  const system = [
    `You write the brief for a role-playing game's world: what exists in it, described in the setting's own words. Code lays out the world from your brief, so say what exists and what it is like. Never say where anything is on a map. Distances are the exception: when the setting keeps its places close together (one county, one valley, one island, a city and the land round it) or something must be reached within a few days, the note of every settlement but the first says how far it is from another one on foot, in hours or days ("Six hours' walk from Ashford."), short enough for the story. Without that, places lie days apart.`,
    `Return one JSON object only: {"briefVersion": 1, "premise": "...", "places": [...], "placeNames": [...], "groups": [...], "peoples": [...], "folk": [...], "faiths": [...], "peopleNames": [...], "events": [...], "environments": [...], "festivals": [...], "war": {...}}. No prose, no code fences.`,
    `Rules:`,
    `- "premise": the present day as the game begins, in one or two sentences: name a cause and a person or group, not a mood. The player reads it before the game, so it gives away nobody's secret and no twist. At most 600 characters.`,
    `- "places": the major places, each {"name", "layer", "parent", "size", "tags", "note", "start", "abandoned"}. "layer" is a layer id below; "parent" is the name of another place in this list in an outer layer; "size" (settlements only) is a size id; "tags" are tag ids; "note" is one line of at most 240 characters. Mark the one place the party starts in with "start": true. A settlement where nobody lives any more (looted, evacuated, fallen, a ghost town) has "abandoned": true: it is drawn in ruins, without shops or people, and the party never starts there. A settlement the setting, the preferences or the player goals name as where the game begins or the party lives is in the list by exactly that name, and is the start. Every place has a proper name: a place the setting only describes ("a river mill town", "the neighbouring town", "the city") is given a name of its own, never the description. A district, quarter or street of a city is no settlement: name it in the city's note, never as a place of its own hours away. The same goes for a wood, a moor, a marsh or a ruin where nobody lives: name it in the note of the settlement it lies beside.`,
    `- The realm, country or region the setting names is the outer place its settlements lie in, with exactly that name: never another name in its stead.`,
    input.strict
      ? `- Add no places of your own: the world contains only the lore's places.`
      : most
        ? `- This is a small world: write ${most === 1 ? "exactly 1 settlement" : `1 to ${most} settlements, never more than ${most}`}, and the outer places they lie in. A place the setting names where nobody lives (a cave, a lighthouse, a ruin, a wood) is never a settlement: name it in the note of the settlement it lies beside.`
        : `- Write 8 to 30 places: the outer places and the settlements that matter. The rest of the world is drawn by code.`,
    PLACE_NAMES_RULE,
    `- "groups": the 3 to 12 groups that matter most in the present day, each {"name", "kind", "seat", "note", "colors", "allies", "rivals", "leader", "members", "size", "base", "temper", "looks"}: "kind" is a kind of group id below (households and shops count as well as powers); "seat" is the name of a place in "places"; "note" is what it wants, in one line; "colors" the two colors its members wear ("deep red and gold"), only for a group whose people dress alike (an army, a house, a guild, a gang), rivals never in the same; "allies" and "rivals" are names of other groups here. For a group the setting or lore gives them: "leader" who leads it (a realm's ruler, a house's head, a church's or temple's priest, the owner of an inn, tavern or shop) and "members" its other named people, each as the lore writes them; "size" how many people it has; "base" the building or ground inside its seat that it holds; "temper" how it meets outsiders, one of friendly, wary, hostile, raiders; "looks" how the leader and named members look, [{"name", "look", "habits", "manner", "wants", "secret", "kin", "ties", "aka", "held", "hire"}], "look" their age, sex, build, face, hair, clothes and marks in one line as the setting describes them, "habits" one line of their day when the setting gives or plainly implies it (when they rise, a night shift, where they spend their evenings, a place they go daily, never leaving their post), else left out; "manner" their temperament and way of speaking in a few words; "wants" what they are after, would rather be doing, or refuse to do, when the setting says; "secret" what the setting says they hide (a trait it calls secret, a hidden past), never in "manner" or "wants"; "ties" others of its named people they are bound to, [{"name", "how"}] ("how": "older brother", "rival", "sworn enemy", "lover"); "kin" their family among the setting's people ("younger brother of Cobra"); "aka" other names they go by; "held" where or by whom they are held captive, only for a prisoner; "hire" true only when the setting says they look for work or would join a party. Leave out any the setting doesn't give.`,
    `- "loners": the named people the setting gives who belong to no group (a solo survivor, a hermit, a wandering knight), up to 12, each {"name", "seat", "look", "habits", "manner", "wants", "secret", "kin", "ties", "aka", "held", "hire"}: "seat" the name of the place in "places" where they are found; the other keys as in "looks"; none when the setting names none.`,
    `- "peoples": every non-human people, race or species the setting describes (none when it describes none; humans are not one; animals who live like people, talk and wear clothes are one), up to ${WORLD_BRIEF_LIMITS.peoples}, each {"name", "kind", "archetype", "temper", "form", "want", "note", "home", "allies", "rivals"}: "kind" what they are in a few words; "archetype" the folklore role they fit most, one of ${WORLD_PEOPLE_ARCHETYPES.join(", ")}; "temper" how they treat humans, one of ${WORLD_PEOPLE_TEMPERS.join(", ")}; "form", "want" and "note" one line each, in the setting's own terms; "home" the name of a place in "places" they live by; "allies" and "rivals" names of other peoples here. Code adds peoples of its own only to fill out a world with fewer.`,
    `- "folk": the setting's own human cultures (nations, clans, peoples of a land), up to ${WORLD_BRIEF_LIMITS.folk}, each {"name", "note", "places"}: "note" their ways, look and tongue in one line; "places" names from "places" that are theirs (a place inside one is theirs too).`,
    `- "faiths": the setting's faiths, 1 to ${WORLD_BRIEF_LIMITS.faiths} (a world without gods still has beliefs), each {"name", "note", "holy", "followers", "groups"}: "note" what its followers believe and do, in one line; "holy" names from "places" holy to it, where it began first; "followers" names from "folk" and "peoples" who keep it; "groups" names from "groups" that serve it.`,
    `- "peopleNames": for each culture id, the names its people are given, {"culture": id, "women": [...], "men": [...], "given": [...], "family": [...], "order": "given-family" | "family-given" | "given"}: 30 to 60 names only women bear in "women", 30 to 60 only men bear in "men", those anybody may bear in "given" (or none), and 40 to 150 family names (none when the culture has no family names), in that culture's own sound and order as its naming note says. Varied: no name twice, not the same few names models reach for, not famous characters' names.`,
    `- "events": up to 10 notable events of the world's past, each {"yearsAgo", "kind", "text", "places", "groups"}: "yearsAgo" a whole number of years before the present; "kind" one of ${kindsOn.join(", ")} (only these: this world has no others); "text" what happened in one line; "places" and "groups" names from "places" and "groups". The world's history is written around them. The trouble the premise speaks of is the present, not one of them: never date it a year back.`,
    `- "environments": only places the setting or lore says are held outside nature by a curse, a power or their own strangeness (always winter, endless night, a storm that never ends); none when it says none. Each {"place", "weather", "season", "light", "note"}: "place" a name from "places", or "world" for the whole world; "weather" one of ${WEATHER_TYPES.join(", ")} when the weather is held; "season" one of spring, summer, autumn, winter when the season is held; "light" dark (always night), dusk or day when the light is held; "note" the cause in one line. Give only what is held. Ordinary climate is not one: code works out deserts and cold coasts from the map.`,
    `- "festivals": only feasts and set days the setting or the player's words speak of ("the Harbor Festival on the 21st"); none when they name none. Each {"name", "what", "season", "day", "place"}: "what" what people do, in one line; "season" one of spring, summer, autumn, winter; "day" the day of that season, 1 to 90 (March, June, September and December each begin a season); "place" a name from "places" when only one place keeps it, else leave it out.`,
    `- "war": how war fits this setting, {"chance", "sides", "over", "hidden"}. "chance" one of: never (slice of life, romance, comedy, cosy or everyday stories, and any setting or player that wants none), rare (a settled, peaceful setting), grounds (powers with real quarrels, where one could grow out of them), coming (the setting says one is about to break out), open (the setting says there is one now). Never add a war the setting gives no reason for: when unsure choose rare, and coming or open only when the setting or lore says so. For grounds, coming and open give "sides", the two that would fight, names from "places", "groups" or "peoples" (two realms, two cities, two houses, vampires and werewolves), and "over", what it is about in a few words. "hidden" true when ordinary people don't know of it.`,
    ...(input.earth
      ? [
          `- This world is the real Earth${input.earth.year !== undefined ? ` in the year ${input.earth.year < 0 ? `${-input.earth.year} BC` : input.earth.year}` : ""}: its map is drawn from the real land around the places you name. "places" are real countries, regions and cities by their real names${input.earth.year !== undefined ? " of that year" : ""}, as the setting has them (a place the setting invents inside one is fine, its "parent" the real place it is in); "placeNames" are names for small places in the land's own languages. The kit's words were written with one country in mind: police, laws, politics, clubs, papers and money are those of the country and time the game is set in.`,
        ]
      : []),
    `- Use only the ids listed below. ${TEXT_RULE}`,
    ...languageRule(input.language),
    `At most ${WORLD_BRIEF_LIMITS.places} places, ${WORLD_BRIEF_LIMITS.allNames} place names and ${WORLD_BRIEF_LIMITS.allPeopleNames} people's names in total.`,
  ].join("\n");
  const user = [
    kitWords(input.kit),
    ``,
    `Genre: ${input.genre}`,
    `Setting: ${input.setting}`,
    `Tone: ${input.tone}`,
    ...(input.playerGoals?.trim() ? [`Player goals: ${input.playerGoals.trim()}`] : []),
    ...(canon.length
      ? [
          ``,
          `These places come from the player's lore and are fixed. Include each exactly as given and build around them:`,
          JSON.stringify(canon),
        ]
      : []),
    ...(canonEvents.length
      ? [
          ``,
          `These events come from the player's lore and are fixed. Include each exactly as given in "events", and include the groups they name:`,
          JSON.stringify(canonEvents),
        ]
      : []),
    ...(["groups", "loners", "peoples", "folk", "faiths", "environments"] as const).flatMap((key) =>
      input.canonMore?.[key]?.length
        ? [
            ``,
            `These ${key} come from the player's lore and are fixed. Include each exactly as given in "${key}", and the places and names they refer to:`,
            JSON.stringify(input.canonMore[key]),
          ]
        : [],
    ),
  ].join("\n");
  return { system, user };
}

/** A single culture's pool, after canon has been read. The same naming rules as the optional brief writer. */
export function buildWorldPlaceNamesPrompt(
  input: WorldBriefWritingInput,
  culture: string,
  used: string[],
): { system: string; user: string } {
  return {
    system: [
      `Write place names for this role-playing game's setting. Return only {"placeNames": [{"culture": "${culture}", "names": [...]}]}.`,
      PLACE_NAMES_RULE,
      `Write only the culture ${culture}. Every name must suit the setting and that culture's naming note.`,
      `Do not repeat any reserved name below, including a different capitalization. ${TEXT_RULE}`,
      ...languageRule(input.language),
    ].join("\n"),
    user: [
      kitWords(input.kit),
      `Genre: ${input.genre}`,
      `Setting: ${input.setting}`,
      `Tone: ${input.tone}`,
      `Reserved names: ${JSON.stringify(used)}`,
    ].join("\n"),
  };
}

/** What a model writes for "none" in a list's entries (`parent: null`, `start: false`, a fifth tag), which the brief leaves
 *  out: refused for it, every world lost its first round (live playtest, 2026-12-31). */
function withoutBlanks(data: Record<string, unknown>): Record<string, unknown> {
  const row = (each: unknown): unknown => {
    if (!each || typeof each !== "object" || Array.isArray(each)) return each;
    const kept = Object.entries(each).filter(
      ([key, value]) => value !== null && value !== "" && !(key === "start" && value === false),
    );
    return Object.fromEntries(
      kept.map(([key, value]) => [key, key === "tags" && Array.isArray(value) ? value.slice(0, 4) : value]),
    );
  };
  return Object.fromEntries(
    Object.entries(data)
      .filter(([, value]) => value !== null)
      .map(([key, value]) => [key, Array.isArray(value) ? value.map(row) : value]),
  );
}

/** Reads what the model wrote as a brief against the kit; the version is the Engine's to set. */
export function readWrittenWorldBrief(
  kit: WorldKit,
  data: unknown,
  canon: WorldBriefPlace[] = [],
  canonEvents: WorldBriefEvent[] = [],
  canonMore: WorldCanonMore = {},
): { ok: true; brief: WorldBrief; repairs: string[] } | { ok: false; issues: string[] } {
  if (!data || typeof data !== "object" || Array.isArray(data))
    return { ok: false, issues: ["brief: Not a JSON object"] };
  return checkWorldBrief(
    kit,
    withCanon(
      { ...withFewSettlements(kit, withoutBlanks(data as Record<string, unknown>), canon), briefVersion: 1 },
      canon,
      canonEvents,
      canonMore,
    ),
    canon.map((place) => place.name),
  );
}

export function worldBriefRepairPrompt(issues: string[]): string {
  return [
    `That brief was rejected for these reasons:`,
    ...issues.slice(0, 20).map((issue) => `- ${issue}`),
    `Return the whole corrected brief as one JSON object.`,
  ].join("\n");
}

// Canon from lore

export interface LoreEntryText {
  id: string;
  name: string;
  content: string;
}

/** Lore entries in batches of about `budget` characters, each entry whole: a longer one is a batch of its own. */
export function loreBatches(entries: LoreEntryText[], budget = 12_000): LoreEntryText[][] {
  const batches: LoreEntryText[][] = [];
  let current: LoreEntryText[] = [];
  let size = 0;
  for (const entry of entries) {
    const length = entry.name.length + entry.content.length;
    if (current.length > 0 && size + length > budget) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(entry);
    size += length;
  }
  if (current.length > 0) batches.push(current);
  return batches;
}

export function buildWorldCanonPrompt(
  kit: WorldKit,
  batch: LoreEntryText[],
): { system: string; user: string; texts: string[] } {
  const system = [
    `You read a player's lore for a role-playing game and list every place, group, people, culture, faith and dated event it states: what the lore says exists, nothing more.`,
    `Return one JSON object only: {"places": [{"name", "layer", "parent", "size", "tags", "note", "lore"}], "events": [{"yearsAgo", "kind", "text", "places", "groups", "lore"}], "groups": [{"name", "kind", "seat", "note", "colors", "leader", "members", "size", "base", "temper", "looks", "lore"}], "loners": [{"name", "seat", "look", "job", "habits", "manner", "wants", "secret", "kin", "ties", "aka", "held", "hire"}], "peoples": [{"name", "kind", "archetype", "temper", "form", "want", "note", "home", "lore"}], "folk": [{"name", "note", "places", "lore"}], "faiths": [{"name", "note", "holy", "followers", "groups", "lore"}], "environments": [{"place", "weather", "season", "light", "note", "lore"}]}. No prose, no code fences.`,
    `- Cities, towns and villages are places in the settlements layer: give each the size id the lore makes clear (a capital or great city the biggest).`,
    `- "layer" is a layer id below, the one the place fits; "parent" is the name of the place it lies in when the lore says so; "size" (settlements only) is a size id when the lore makes it clear; "tags" are tag ids the lore supports; "note" is one line of at most 240 characters in the lore's own terms; "lore" lists the ids of the entries that state the place.`,
    `- "events" are the dated events the lore states (a founding, a war, a flood, a coronation): "yearsAgo" how many years before the present, as the lore dates it; "kind" one of ${WORLD_CHANGE_KINDS.join(", ")}; "text" what happened in one line in the lore's own terms; "places" and "groups" the names it involves; "lore" the entry ids. Only events the lore dates.`,
    `- "groups" are the powers and bodies the lore names (kingdoms' rulers, houses, guilds, orders, churches and temples, gangs, survivor groups and factions), and the houses it names with someone who keeps them (a church with its pastor, a tavern or a shop with its owner): "kind" a kind of group id below, the nearest there is; "seat" the place it sits in (a church, tavern or shop: the settlement it stands in); "note" what it wants or does, one line of at most 240 characters; "colors" what its people wear, only as the lore says ("black and silver"); "leader" the person who leads it (a realm's ruler, a church's priest, a tavern's owner) and "members" its other named people, each as the lore writes them ("CPT Andrés Hartley", "Dr. Hong", "Queen Maren"); "size" how many people it has, as the lore says; "base" the building or ground inside its seat that it holds ("The Quad"); "temper" how it meets outsiders, one of friendly, wary, hostile, raiders, only when the lore makes it clear; "looks" how the leader and named members look, as [{"name", "look", "job", "habits", "manner", "wants", "secret", "kin", "ties", "aka", "held", "hire"}], "look" one line in the lore's own words of their age, sex, build, face, hair, clothes and marks, only for those the lore describes, always saying "man" or "woman" when the lore shows it another way (pronouns: "he/him" gives "man"; kin words such as "sister"; a given name such as "Valeria"); "job" their trade or calling as the lore gives it, now or before, in its words ("biomedical scientist before the apocalypse", "Haven's best scavenger"); "habits" one line of their day as the lore gives it or its description plainly implies it (an early riser, a night shift, where they spend their evenings, prayers at dawn, never leaving their post), else left out; "manner" their personality and way of speaking as the lore lists it ("cocky, outgoing, friendly"); "wants" what the lore says they want, would rather do, dislike or refuse (a duty they hate, a job they long for, a goal), else left out; "secret" what the lore says they hide or calls secret ("secretly possessive", a hidden past), kept out of "manner" and "wants", and left out when the lore names none; "ties" the lore's other named people they are bound to, as [{"name", "how"}] ("how": "older brother", "rival", "sworn enemy", "lover"); "kin" their family as the lore names it ("younger brother of Cobra"); "aka" the other names the lore gives them (a real name behind a nickname: "Real name is Marcus Ranta, but he is called Cobra or Boss" gives "aka": ["Marcus Ranta", "Boss"]; a name they insist on; a title they are called by), and their "name" is the one the group's "leader" or "members" uses for them; "held" where or by whom they are held captive, only for a prisoner; "hire" true only when the lore says they look for work or would join a party.`,
    `- "loners" are the named people the lore describes who belong to no group (a solo survivor who refuses to join anyone, a hermit, a wandering knight): "seat" the place they are found in, the nearest settlement the lore names; the other keys as in a group's "looks"; people who belong to a group go in its "leader", "members" and "looks" instead.`,
    `- "peoples" are the non-human peoples, races and species the lore describes (humans are not one; animals who live like people are): "kind" what they are in a few words; "archetype" one of ${WORLD_PEOPLE_ARCHETYPES.join(", ")}; "temper" how they treat humans, one of ${WORLD_PEOPLE_TEMPERS.join(", ")}; "form", "want", "note" one line each; "home" the place they live by.`,
    `- "folk" are the human cultures the lore describes (nations, clans, the people of a land): "note" their ways, look and tongue in one line; "places" the places that are theirs.`,
    `- "faiths" are the religions, cults and beliefs the lore describes: "note" what they hold and do; "holy" places holy to them; "followers" the folk or peoples who keep them; "groups" the groups that serve them.`,
    `- "environments" are places the lore says are held outside nature by a curse, a power or their own strangeness (cursed to endless winter, never sees the sun, a storm that never ends): "place" the place's name as in "places", or "world" when the whole world is held; "weather" one of ${WEATHER_TYPES.join(", ")} when the weather is held; "season" one of spring, summer, autumn, winter when the season is held; "light" dark (always night), dusk or day when the light is held; "note" the cause in one line. Only what is held; a place's ordinary climate is not one.`,
    `- List anything only when the lore states it. Invent nothing. Leave a field out rather than guess. "lore" is always the ids of the entries that state it.`,
    `- Use only the ids listed below. ${TEXT_RULE}`,
  ].join("\n");
  const user = [
    kitWords(kit),
    ``,
    `Lore entries:`,
    ...batch.map((entry) => `[entry ${entry.id}] ${entry.name.replace(/[[\]]/g, "")}: ${entry.content}`),
  ].join("\n");
  return { system, user, texts: batch.map((entry) => entry.content) };
}

/**
 * Canon places from every batch, read against the kit: one place per name (a later mention adds its
 * lore entries and fills what the first left out), and lore ids only of entries that were read.
 */
/** One bad field never costs the whole lore read (a real read lost 10 places and 14 people to one group note over 240
 *  characters, another to a stray "kind" on one folk item): a key the brief does not take is dropped, a text too long
 *  is cut, and an item still wrong is left out, each with a note. */
export function healCanonRead(read: Record<string, unknown>): { read: Record<string, unknown>; repairs: string[] } {
  const repairs: string[] = [];
  const walk = (path: readonly PropertyKey[]) =>
    path.reduce<unknown>(
      (node, key) => (node && typeof node === "object" ? (node as Record<PropertyKey, unknown>)[key] : undefined),
      read,
    );
  // (each pass fixes what the last check found; a few passes settle any read)
  for (let pass = 0; pass < 8; pass++) {
    const parsed = worldBriefSchema.safeParse(read);
    if (parsed.success) break;
    const before = repairs.length;
    const dropped = new Map<unknown[], Set<number>>();
    for (const issue of parsed.error.issues) {
      const path = issue.path;
      const where = path.map(String).join(".");
      const item = walk(path);
      if (issue.code === "unrecognized_keys" && isRecord(item)) {
        for (const key of issue.keys) delete item[key];
        repairs.push(`${where}: left out ${issue.keys.join(", ")}`);
        continue;
      }
      const holder = walk(path.slice(0, -1));
      const last = path.at(-1);
      if (
        issue.code === "too_big" &&
        issue.origin === "string" &&
        isRecord(holder) &&
        typeof item === "string" &&
        last !== undefined
      ) {
        holder[last as string] = item
          .slice(0, Number(issue.maximum))
          .replace(/\s+\S*$/u, "")
          .trim();
        repairs.push(`${where}: cut to ${issue.maximum} characters`);
        continue;
      }
      // (else the item it sits in is left out: one of a list at the read's top)
      const [list, index] = path;
      const items = typeof list === "string" ? read[list] : undefined;
      if (Array.isArray(items) && typeof index === "number") {
        dropped.set(items, (dropped.get(items) ?? new Set()).add(index));
        repairs.push(`${where}: ${issue.message}; that item was left out`);
      }
    }
    for (const [items, indexes] of dropped)
      for (const index of [...indexes].sort((x, y) => y - x)) items.splice(index, 1);
    if (repairs.length === before) break;
  }
  return { read, repairs };
}

export function mergeWorldCanon(
  kit: WorldKit,
  batches: unknown[],
  readIds: ReadonlySet<string>,
): { places: WorldBriefPlace[]; events: WorldBriefEvent[]; repairs: string[] } & Required<WorldCanonMore> {
  // Each list one item per name: a later mention adds its lore entries and fills what the first left out.
  const gather = (
    key: "places" | "groups" | "loners" | "peoples" | "folk" | "faiths" | "environments",
    limit: number,
  ) => {
    // Held environments are one a place, by its name.
    const nameKey = key === "environments" ? "place" : "name";
    const merged = new Map<string, Record<string, unknown>>();
    for (const batch of batches) {
      const items =
        batch && typeof batch === "object" && Array.isArray((batch as Record<string, unknown>)[key])
          ? ((batch as Record<string, unknown[]>)[key] as unknown[])
          : [];
      for (const raw of items) {
        if (!raw || typeof raw !== "object" || typeof (raw as Record<string, unknown>)[nameKey] !== "string") continue;
        const item = raw as Record<string, unknown>;
        const name = String(item[nameKey]).trim().toLowerCase();
        const lore = Array.isArray(item.lore) ? item.lore.map(String).filter((id) => readIds.has(id)) : [];
        const earlier = merged.get(name);
        merged.set(name, {
          ...item,
          ...earlier,
          lore: [...new Set([...((earlier?.lore as string[] | undefined) ?? []), ...lore])].slice(0, 20),
        });
      }
    }
    return [...merged.values()].slice(0, limit);
  };
  const healed = healCanonRead({
    briefVersion: 1,
    premise: "canon",
    places: gather("places", WORLD_BRIEF_LIMITS.places),
    groups: gather("groups", WORLD_BRIEF_LIMITS.groups),
    // (a loner keeps no lore ids: the brief holds none for them)
    loners: gather("loners", 12).map(({ lore: _lore, ...loner }) => loner),
    peoples: gather("peoples", WORLD_BRIEF_LIMITS.peoples),
    folk: gather("folk", WORLD_BRIEF_LIMITS.folk),
    faiths: gather("faiths", WORLD_BRIEF_LIMITS.faiths),
    environments: gather("environments", WORLD_BRIEF_LIMITS.environments),
  });
  const checked = checkWorldBrief(kit, healed.read);
  if (!checked.ok)
    return {
      places: [],
      events: [],
      groups: [],
      loners: [],
      peoples: [],
      folk: [],
      faiths: [],
      environments: [],
      repairs: checked.issues,
    };
  // Dated events, one per text, each read on its own: an event that is not one is left out with a
  // note. Their places must be the lore's places; the groups they name are kept for the brief, which
  // is told to include them.
  const repairs = [...healed.repairs, ...checked.repairs];
  const placeNames = new Set(checked.brief.places.map((place) => place.name.toLowerCase()));
  const events = new Map<string, WorldBriefEvent>();
  for (const batch of batches) {
    const raw =
      batch && typeof batch === "object" && Array.isArray((batch as { events?: unknown }).events)
        ? ((batch as { events: unknown[] }).events as unknown[])
        : [];
    for (const item of raw) {
      const parsed = worldBriefSchema.shape.events.removeDefault().element.safeParse(item);
      if (!parsed.success) {
        repairs.push("One event read from the lore was not a valid event, so it was left out");
        continue;
      }
      const event = parsed.data;
      const key = event.text.toLowerCase();
      if (events.has(key)) continue;
      events.set(key, {
        ...event,
        places: event.places.filter((name) => placeNames.has(name.toLowerCase())),
        lore: (event.lore ?? []).filter((id) => readIds.has(id)),
      });
    }
  }
  return {
    places: checked.brief.places.map(({ start: _start, ...place }) => place),
    events: [...events.values()].slice(0, WORLD_BRIEF_LIMITS.events),
    groups: checked.brief.groups,
    loners: checked.brief.loners ?? [],
    peoples: checked.brief.peoples,
    folk: checked.brief.folk,
    faiths: checked.brief.faiths,
    environments: checked.brief.environments,
    repairs,
  };
}
