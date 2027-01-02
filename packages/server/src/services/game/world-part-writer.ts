// The model writing one part of a world for its maker (Capability API 1.886): people, places, how a town is built,
// quests, what people know, or how the game opens. It is given the world as the maker has it, unsaved changes and all,
// and what it writes is checked against that world, so every proposal can be added as it stands. Nothing is stored
// here: the maker looks the proposals over and keeps the ones they like.
import { isRecord } from "../../utils/large-json.js";
import {
  STORY_MAX,
  STORY_PARTY_MAX,
  WORLD_TOWN_BASES,
  WORLD_TOWN_HOUSES,
  checkStoryScript,
  storyQuestAfter,
  compileGameWorld,
  worldAsksShore,
  worldEditIssues,
  worldEditsSchema,
  worldOutInTheLand,
  worldPeopleTold,
  worldPlayerText,
  worldStandsInStreets,
  worldPlaceReach,
  worldShoreNear,
  worldTerrainEntries,
  type GameWorld,
  type StoryScript,
  type StoryScriptInput,
  type WorldEdits,
  type WorldPlace,
} from "@marinara-engine/shared";
import { TEXT_RULE, kitWords, languageRule } from "./world-brief-writer.js";
import { worldPeopleOf } from "./world-editor.service.js";

export const WORLD_PARTS = ["people", "places", "town", "quests", "knowledge", "opening"] as const;
export type WorldPart = (typeof WORLD_PARTS)[number];

export interface WorldPartInput {
  part: WorldPart;
  /** What the maker wants, in their words. */
  ask: string;
  /** The world with the maker's changes, saved or not. */
  game: GameWorld;
  story: StoryScript | null;
  /** The settlement asked about, for its people or how it is built. */
  place?: string;
  language?: string;
  /** The ask is a whole world's description: only what it speaks of is made, and there may be none of it. */
  described?: true;
}

/** What a part's proposals are, by part: each list or object goes into the edit layer or the story as it stands. */
export type WorldPartWritten =
  /** `companions`: who of them travels with the player from the start, by id (a whole world's description only). */
  | { people: NonNullable<WorldEdits["addedPeople"]>; companions?: string[]; player?: WorldEdits["player"] }
  | { places: NonNullable<WorldEdits["added"]> }
  | { plan: NonNullable<NonNullable<WorldEdits["towns"]>[number]["plan"]> }
  | {
      quests: StoryScript["quests"];
      endings?: StoryScript["endings"];
      choices?: StoryScript["choices"];
      twists?: StoryScript["twists"];
      intro?: StoryScript["intro"];
    }
  | { knowledge: StoryScript["knowledge"] }
  | { intro: NonNullable<StoryScript["intro"]> };

const MOST_PLACES = 140;
const MOST_PEOPLE = 120;

const settlementDepth = (game: GameWorld) => game.kit.layers.findIndex((layer) => layer.settlements);
/** How much a maker's words speak of a name. */
const spokenOf = (ask: string, name: string) => ask.toLowerCase().includes(name.toLowerCase());

/** The world in words: what a part is written into. The places and people the maker names, and the ones made by hand,
 *  come first, so a large world never cuts them off. */
function worldWords(input: WorldPartInput): string {
  const { game, story, ask } = input;
  const depth = settlementDepth(game);
  const byId = new Map(game.world.places.map((place) => [place.id, place]));
  const chosen = input.place ? byId.get(input.place) : undefined;
  const weight = (place: WorldPlace) =>
    (place === chosen ? 8 : 0) +
    (spokenOf(ask, place.name) ? 4 : 0) +
    (place.byHand ? 2 : 0) +
    (place.depth <= depth ? 1 : 0) +
    (place.id === game.world.startId ? 1 : 0);
  const places = game.world.places
    .map((place, at) => ({ place, at, weight: weight(place) }))
    .sort((a, b) => b.weight - a.weight || a.at - b.at)
    .slice(0, MOST_PLACES)
    .map(({ place }) => place);
  const layer = (place: WorldPlace) => game.kit.layers[place.depth]?.label ?? place.layer;
  const placeLine = (place: WorldPlace) =>
    `${place.id}: ${place.name} (${[
      layer(place),
      place.size && game.kit.sizes.find((size) => size.id === place.size)?.label,
      place.parentId &&
        `${place.depth > depth && worldOutInTheLand(place, byId.get(place.parentId)!) ? "outside" : "in"} ${byId.get(place.parentId)?.name}`,
      place.id === game.world.startId && "the game starts here",
    ]
      .filter(Boolean)
      .join(", ")})${place.note ? `: ${place.note}` : ""}`;
  const added = new Map((game.edits?.addedPeople ?? []).map((person) => [person.id, person]));
  // Of a whole world's description, the people its groups name have only a name and looks yet: they are written in full
  // with the rest, and no longer listed as somebody there is (Sonnet builder playtest, 2027-01-02: the three the story
  // is about could not be described, with random ages and ways).
  const wrote = new Set((game.edits?.addedPeople ?? []).map((person) => person.name.trim().toLowerCase()));
  const toCard =
    input.part === "people" && input.described
      ? places
          .filter((place) => place.depth >= depth)
          .flatMap((place) => worldPeopleTold(game, place.id))
          .filter((each) => !wrote.has(each.name.toLowerCase()))
      : [];
  const uncarded = new Set(toCard.map((each) => each.name.toLowerCase()));
  const people: string[] = [];
  for (const place of places) {
    if (people.length >= MOST_PEOPLE) break;
    if (place.depth < depth) continue;
    const few = place === chosen || spokenOf(ask, place.name) ? 30 : 4;
    // Everybody the maker wrote, and a few of the others: a fifth person of theirs, the companion, was left out and their
    // quest belonged to nobody (Sonnet builder playtest, 2027-01-01).
    const named = worldPeopleOf(game, place.id).filter((each) => each.named && !uncarded.has(each.name.toLowerCase()));
    for (const person of [
      ...named.filter((each) => each.byHand),
      ...named.filter((each) => !each.byHand).slice(0, few),
    ]) {
      const more = added.get(person.id);
      people.push(
        `${person.id}: ${person.name}, ${[person.role, more?.years && `${more.years} years old`].filter(Boolean).join(", ")}, at ${byId.get(more?.at ?? "")?.name ?? place.name}${[
          more?.manner,
          more?.wants && `Wants: ${more.wants}`,
          more?.secret && `Secret: ${more.secret}`,
        ]
          .filter(Boolean)
          .map((each) => `. ${each!.replace(/\.$/u, "")}`)
          .join("")}`,
      );
    }
  }
  const { brief } = game;
  const maps = game.edits?.maps ?? [];
  return [
    kitWords(game.kit),
    ...(brief.premise ? [`Premise: ${brief.premise}`] : []),
    ...(game.edits?.player ? [`The player's character:`, worldPlayerText(game.edits.player)] : []),
    ...(brief.groups.length
      ? [`Groups: ${brief.groups.map((group) => `${group.name}${group.note ? ` (${group.note})` : ""}`).join("; ")}`]
      : []),
    ``,
    `Places (id: name):`,
    ...places.map(placeLine),
    ``,
    `People (id: name):`,
    ...(people.length ? people.slice(0, MOST_PEOPLE) : ["none yet"]),
    ...(toCard.length
      ? [
          ``,
          `People the groups name, who are not written yet. Write each of them under exactly this name, unless they are the player's character:`,
          ...toCard.map((each) => `${each.name}, ${each.role}${each.look ? `. ${each.look}` : ""}`),
        ]
      : []),
    ...(story?.quests.length
      ? [
          ``,
          `Quests there are already (id: title):`,
          ...story.quests.map(
            (quest) =>
              `${quest.id}: ${quest.title}${quest.main ? " (main questline)" : ""}${
                quest.after?.length
                  ? `, after ${storyQuestAfter(quest)
                      .map((each) => (each.is === "done" ? each.quest : `${each.quest} is ${each.is}`))
                      .join(" and ")}`
                  : ""
              }: ${quest.summary}`,
          ),
        ]
      : []),
    ...(story?.fights.length
      ? [``, `Fights ready to be used (id: name):`, ...story.fights.map((fight) => `${fight.id}: ${fight.name}`)]
      : []),
    ...(input.part === "quests" && maps.length
      ? [
          ``,
          `What stands on maps made by hand (place id, thing id: what it is):`,
          ...maps.flatMap((map) => [
            ...(map.foes ?? []).map((foe) => `${map.place}, ${foe.id}: enemies, ${foe.name ?? foe.creature}`),
            ...(map.doors ?? []).map((door) => `${map.place}, ${door.id}: ${door.name ?? "a locked door"}`),
            ...(map.texts ?? []).map((each) => `${map.place}, ${each.id}: a text to read, ${each.name ?? "untitled"}`),
            ...(map.chests ?? []).map(
              (chest) =>
                `${map.place}, ${chest.id}: ${chest.name ?? "a chest"}${chest.holds?.length ? ` with ${chest.holds.map((each) => each.item).join(", ")}` : ""}`,
            ),
          ]),
        ]
      : []),
    ...(story?.directions.length
      ? [
          ``,
          `The story so far, as its maker tells the Game Master:`,
          ...story.directions.slice(0, 12).map((each) => each.text),
        ]
      : []),
  ].join("\n");
}

const SHAPES: Record<WorldPart, (input: WorldPartInput) => string[]> = {
  people: (input) => [
    `Return {"people": [{"place", "name", "role", "sex", "species", "noFigure", "years", "look", "manner", "wants", "secret", "leads"${input.described ? `, "companion"` : ""}}]${input.described ? `, "player": {"name", "role", "sex", "species", "years", "look"}` : ""}}.`,
    ...(input.described
      ? [
          `- "companion" is true only for someone the maker says travels with the player from the start ("my friend Rowan comes with me"). Their "place" is where the game starts. Leave it out for everyone else.`,
          `- "player" is the character the player plays, only when the maker says who that is ("you are a young squirrel messenger", "the player is a retired detective"): "name" if they have one, "role" one or two lines on their part in the story, and the rest as for people. They are never in "people" too. Leave out what the maker does not say, and leave "player" out when they say nothing of them.`,
        ]
      : []),
    `- "place" is the id of the settlement they live in, or better of the place inside one where the words or their work put them. Somebody who is missing, hiding or held somewhere as the game starts is put where they really are then, not where they used to live: a game shows them there from the first scene. "role" is their work or standing in a few words (at most 40 characters).`,
    `- "sex" is "woman" or "man", "years" how old they are in whole years. Leave either out for someone it does not fit.`,
    `- "species" is what they are when they are not human ("fox", "dwarf", "house spirit"). Leave it out for humans. Animals who live like people are drawn as animals in clothes. For someone who is only an animal, with no clothes and no speech, the "role" says so ("an ordinary owl", "a pack camel"). "noFigure" is true only for someone with no body of a person or an animal, such as a dragon or a voice in a machine.`,
    `- "look" is one line on their body, hair, skin and clothes, only what can be seen. "manner" is one line on how they speak and act, something a player would remember.`,
    `- "wants" is one line on what they are after right now. "secret" is one line on what they hide, and when they would admit it. Only the Game Master reads both. Leave "secret" out for someone with nothing to hide.`,
    `- "leads" is a group's name from the list, only for the person who leads it. Leave it out for everyone else.`,
    `- Names suit their culture's naming note and repeat nobody's name in the list.`,
  ],
  places: (input) => [
    `Return {"places": [{"name", "layer", "near", "direction", "far", "size", "tags", "note", "sells", "foes", "prosperity"}]}.`,
    `- "layer" is a layer id: ${input.game.kit.layers
      .slice(settlementDepth(input.game))
      .map((layer) => layer.id)
      .join(" or ")}. Never an outer one.`,
    `- "near" is the id of a settlement on the map. A settlement you add stands out from it. Any other place belongs to it: "far" "in" for one in its streets or right at its edge, minutes away on foot, that is part of its daily life (an inn, a temple, a mill, a harbor, the pit its people work in), else out in the land around it (a ruin, a cave, a shrine).`,
    `- "direction" is one of north, northeast, east, southeast, south, southwest, west, northwest. "far" is one of in, close (about three hours on foot), day, distant.`,
    `- "size" (settlements only) is a size id, "tags" are tag ids, "prosperity" (settlements only) is poor, modest or rich. "note" is one line of at most 240 characters that begins with what it is ("A lantern shop run by an old badger").`,
    `- "sells" is only for a shop, a stall or anywhere else that sells things over a counter: 3 to 8 goods {"name", "cost"} that suit it and the maker's words, "name" what the buyer gets ("Honey bun"), "cost" one of cheap, ordinary, costly, precious. Leave it out for every other place.`,
    `- "foes" is only for a place that enemies hold (bandits in a mine, wolves in a den): {"who", "boss"}. "who" says what they are, with the kind of creature or person in plain words and their own name if they have one ("Cut Strings bandits", at most 80 characters). "boss" is the name of who leads them, only when the maker names one. Leave it out for every other place.`,
    `- Every place has a proper name of its own that no other place has.`,
  ],
  town: () => [
    `Return {"plan": {...}} with how the town is built. Every field may be left out: leave out what the maker does not speak of.`,
    `- "size": village, town or city. "basis", what it grew up around: ${WORLD_TOWN_BASES.join(", ")}. "ground": hill or flat.`,
    `- "walled", "cathedral", "university": true or false. "houses", what they are built of: ${WORLD_TOWN_HOUSES.join(", ")}.`,
    `- "fair": true when a fair stands on its square all year. "stilts": true when it stands on posts over water (never a city).`,
  ],
  quests: () => [
    `Return {"quests": [{"id", "title", "summary", "main", "companion", "from", "place", "after", "begins", "limit", "steps", "reward", "outcomes", "fails", "onFail"}]}.`,
    `- "id" is q1, q2 and so on, new ids that no quest in the list has. "title" at most 80 characters. "summary" is what it is about, as the player's quest log says it, at most 300 characters. Say when its trouble began if that matters ('since last night'), so the story keeps to it. Never give away a secret in it.`,
    `- "main": true for the main questline only. "companion": the id of the person whose own quest it is, only for a companion's quest. Such a quest begins once they travel with the party, unless its own "reward" is that they join. "from": the id of who gives it. "place": the id of where.`,
    `- "after" lists ids of quests that must be done first, from your own or the list. A questline is quests that each come after the one before. Leave it out for a quest open from the start.`,
    `- One of them may be {"quest": id, "is": "failed"} for a quest that only comes when the other is lost, or {"quest": id, "is": "over"} for either way.`,
    `- "begins": {"on": "gm"} for a quest someone offers in play. Leave it out for one that begins by itself once what comes before it is done.`,
    `- "steps": 1 to 8, each {"text", "done", "tell", "limit"}. "text" is what to do, at most 200 characters. "done" is what finishes it, one of: {"on": "arrive", "place": place id}; {"on": "meet", "person": person id}; {"on": "fight", "outcome": "victory"} for winning a fight while it is the step to do, with "fight": a fight id from the list or "foe": {"place": place id, "thing": enemies' id} when it is one of those; {"on": "opened", "place": place id, "thing": id} for a door or chest from the list; {"on": "gm"} when the Game Master judges it. "meet" is finished by the first words they exchange: for somebody who must first be persuaded, or must tell something, use gm. The Engine finishes every kind but gm by itself, so use arrive, meet, fight and opened wherever they fit, and gm only for what a talk, a search or a decision settles: at most every other step. "tell" is a secret for the Game Master as the step is finished: what is found, who lies, what happens next.`,
    `- A step may also have "optional": true for something extra the quest can be done without, "together": true when it can be done in any order with the step before it, and "times": 2 or more for something to be done that often ("Search 3 of the graves"; its "done" must be gm, fight, meet or arrive). Use them where they fit, not on every quest.`,
    `- "outcomes", only when the quest can truly end another way than by its last step: a list of {"id", "title", "on": the same kinds as "done", "tell", "do": a list like "reward"}. "title" is how it ended, as the quest log says it ("The bandit goes free"); its "do" comes in place of "reward".`,
    `- "reward": a list of {"give": {"item": name, "summary": what it is}}, {"tell": what the Game Master makes happen} {"take": {"item": name}} for what the party hands over, {"earn": {"amount": "20 silver"}} in the world's own coins, or {"recruit": person id} for someone who joins the party.`,
    `- "limit", only when time truly matters: {"hours": number, "tell": what happens when it runs out}, in hours of the game's own time from when the quest begins (24 for a day; a journey between towns takes days). Most quests have none. The walk, the talks and a fight each take hours, so give twice what the steps need at least, also when the maker names a shorter time in the story ("an hour before the show"): keep their words in "tell" and the summary, as the day's end or the evening. When the maker names no time, at least 24. A step may have one of its own, from when it is the step to do. The quest is lost when it is over, and the player sees what is left.`,
    `- "fails", only when the quest can be lost some other way: a list of {"on": the same kinds as "done", "tell": what happens then}.`,
    `- "onFail": a list like "reward" of what happens when it is lost, whichever way. Give a quest that can be lost something that comes of it.`,
    `- Use only ids from the lists.`,
  ],
  knowledge: () => [
    `Return {"knowledge": [{"person", "keys", "text"}]}: things people know and may say in play.`,
    `- "person" is the id of who knows it. "keys" are words that bring it up (1 to ${STORY_MAX.knowledgeKeys}). Give a person, or keys, or both: with only keys it is common knowledge.`,
    `- "text" is what they know, at most 800 characters, told to the Game Master and not to the player: rumours, secrets, lies they believe.`,
  ],
  opening: () => [
    `Return {"intro": {"text"}}: the game's first message, word for word, as the player reads it. Two to five paragraphs, separated by a blank line.`,
    `- Set the scene where the game starts, with something happening and someone to answer. Speak to the player as "you". Never decide what they do, say or feel. End on a moment that asks for their move.`,
  ],
};

export function buildWorldPartPrompt(input: WorldPartInput): { system: string; user: string } {
  const system = [
    `You help the maker of a role-playing game's world write one part of it. Write what the maker asks for, in the world as it stands: its tone, its places, its people.`,
    `Return one JSON object only. No prose around it, no code fences.`,
    ...SHAPES[input.part](input),
    ...(input.part === "opening" ? [`- No double braces and no angle brackets.`] : [`- ${TEXT_RULE}`]),
    input.described && input.part === "places"
      ? `- The maker's words describe the whole world. Make every place they name or clearly speak of that someone could go to ("the smugglers' sea cave", "the old mine", "the lighthouse") and that the list does not have yet, at most 8, each out in the land unless the words make it part of a town or village (its pithead, its mill, its chapel). "layer" is "${input.game.kit.layers[settlementDepth(input.game) + 1]?.id}" for all of them: make no settlement. A name for a cave, mine, crypt, ruin or tunnel says so ("Gull Cave"). When they speak of no such place, return {"places": []}.`
      : input.described && input.part === "quests"
        ? `- The maker's words describe the whole world. Write its main questline: 1 to 3 quests with "main": true, each after the one before, 3 to 6 steps in the first, from the trouble the words speak of to how it is settled. The first begins where the game starts. Use the people and places the words speak of, by their ids. The last of these quests also has "ending": {"title", "epilogue"}: how the story ends once it is done, with "title" at most 80 characters and "epilogue" one or two paragraphs, at most 1200 characters. Someone the words say joins the player later joins by a {"recruit": person id} in the "reward" of the quest where that happens. Beside "quests", return these only when the words speak of them: "choice", the decision the story comes down to, {"text": what it is about, "options": 2 to 4 of {"text": what the player chooses, at most 120 characters, "tell": what comes of it, "ending": {"title", "epilogue"}}}. The player is asked when the last main quest is done, and each option with an "ending" ends the game its own way, so write every ending the words describe here, leave the last quest's own "ending" out, and let no step say which way the player decides. "twists", up to 3 truths the player finds out late, each {"truth": at most 400 characters, "hint": what may be noticed before, at most 150 characters, "hintAfter" and "revealAfter": ids of your quests whose end brings the hint and the truth}. "intro": how the game opens, in one to three sentences for the Game Master.`
        : input.described
          ? `- The maker's words describe the whole world. Make every person they name or clearly speak of ("the bell priest who hates the guild"), at most 24, with all that is said of each: their work, looks, powers, ways, wants and secrets, and where they live. Say a power or a special skill in "role" or "manner". Make nobody else. When they speak of no single person, return {"people": []}.`
          : `- Write as many as the maker asks for, or 3 when they do not say. Be specific: names, trades, wants and things, never moods.`,
    ...languageRule(input.language),
  ].join("\n");
  const place = input.place && input.game.world.places.find((each) => each.id === input.place);
  const user = [
    worldWords(input),
    ``,
    ...(place ? [`This is about ${place.name} (${place.id}).`] : []),
    `The maker asks: ${input.ask}`,
  ].join("\n");
  return { system, user };
}

export function worldPartRepairPrompt(issues: string[]): string {
  return [
    `That was refused for these reasons:`,
    ...issues.slice(0, 20).map((issue) => `- ${issue}`),
    `Return the whole corrected JSON object.`,
  ].join("\n");
}

type Row = Record<string, unknown>;
/** Only the keys asked for, without the empty ones a model fills a shape out with. */
function only(row: Row, keys: readonly string[]): Row {
  return Object.fromEntries(
    keys.flatMap((key) => {
      const value = row[key];
      return value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && !value.length) ||
        (key === "main" && value !== true)
        ? []
        : [[key, value]];
    }),
  );
}
const listOf = (data: unknown, key: string): Row[] | null => {
  const list = isRecord(data) ? data[key] : null;
  return Array.isArray(list) && list.length && list.every(isRecord) ? (list as Row[]) : null;
};

/** The edit layer with something added, read and checked; the issues are the edit layer's own. */
function checkedEdits(
  game: GameWorld,
  change: Partial<WorldEdits>,
): { ok: true; edits: WorldEdits } | { ok: false; issues: string[] } {
  const parsed = worldEditsSchema.safeParse({ editsVersion: 1, ...game.edits, ...change });
  if (!parsed.success)
    return { ok: false, issues: parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`) };
  const issues = worldEditIssues(game, parsed.data);
  return issues.length ? { ok: false, issues } : { ok: true, edits: parsed.data };
}

/** What lies out in the land by its name, whatever is said of it. */
const WILD =
  /\b(?:burrow|cave|cavern|grotto|mine|den|lair|nest|ruins?|tunnels?|crypt|barrow|tomb|quarry|woods?|forest|grove|swamp|marsh|peak|falls)s?\b/iu;
const DIRECTIONS: Record<string, [number, number]> = {
  north: [0, -1],
  northeast: [0.7, -0.7],
  east: [1, 0],
  southeast: [0.7, 0.7],
  south: [0, 1],
  southwest: [-0.7, 0.7],
  west: [-1, 0],
  northwest: [-0.7, -0.7],
};
const DISTANCES: Record<string, number> = { close: 3, day: 5, distant: 10 };

/** The land cell nearest to where a place was asked for, clear of every other place. */
function cellFor(
  game: GameWorld,
  from: { x: number; y: number },
  direction: unknown,
  far: unknown,
  taken: Array<{ x: number; y: number }>,
  apart: number,
  /** Land that is a settlement's own, where the overworld shows no other place. */
  towns: Array<{ at: { x: number; y: number }; reach: number }> = [],
  /** By the water, where there is any near: a lighthouse, a sea cave. */
  shore = false,
): { x: number; y: number } | null {
  const [dx, dy] = DIRECTIONS[String(direction)] ?? [1, 0];
  const reach = DISTANCES[String(far)] ?? DISTANCES.close!;
  const target = { x: from.x + dx * reach, y: from.y + dy * reach };
  const { width, height, ground, terrain } = game.world;
  const entries = worldTerrainEntries(game.kit);
  const kinds = terrain.map((id) => entries.find((entry) => entry.id === id)?.kind ?? "open");
  const kindAt = (cell: number) => kinds[parseInt(ground[cell]!, 36)];
  const near = shore ? worldShoreNear((cell) => kindAt(cell) === "water", width, height) : null;
  let best: { x: number; y: number } | null = null;
  let least = Infinity;
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) {
      if (kindAt(y * width + x) !== "open") continue;
      const off = Math.hypot(x - target.x, y - target.y);
      const away = off - (near && off <= 5 ? near[y * width + x]! * 14 : 0);
      if (away >= least || taken.some((each) => Math.hypot(each.x - x, each.y - y) < apart)) continue;
      if (towns.some((each) => Math.hypot(each.at.x - x, each.at.y - y) <= each.reach)) continue;
      least = away;
      best = { x, y };
    }
  return best;
}

type Read = { ok: true; value: WorldPartWritten } | { ok: false; issues: string[] };

function readPeople(input: WorldPartInput, listed: Row[], told?: unknown): Read {
  const player = isRecord(told) ? only(told, ["name", "role", "sex", "species", "years", "look"]) : {};
  const playerSaid = Object.keys(player).length > 0;
  // The player's character is nobody the player could meet.
  const rows = listed.filter(
    (row) => !player.name || String(row.name).trim().toLowerCase() !== String(player.name).trim().toLowerCase(),
  );
  const next = new Map<string, number>();
  for (const { id, placeId } of input.game.edits?.addedPeople ?? [])
    next.set(placeId, Math.max(next.get(placeId) ?? 0, Number(id.slice(id.lastIndexOf("-e") + 2)) || 0));
  const places = new Map(input.game.world.places.map((place) => [place.id, place]));
  const fresh = rows.map((row) => {
    // Somebody of a shop or an inn in town lives in the town and is found there: under the town's people, not hidden
    // away with the shop (Sonnet builder playtest, 2026-12-31).
    const named = places.get(String(row.place ?? input.place ?? ""));
    const town = named?.rank === undefined ? places.get(named?.parentId ?? "") : undefined;
    const found = named && town?.rank !== undefined && !worldOutInTheLand(named, town) ? named.id : undefined;
    const placeId = found ? town!.id : String(row.place ?? input.place ?? "");
    const n = (next.get(placeId) ?? 0) + 1;
    next.set(placeId, n);
    return {
      id: `${placeId}-e${n}`,
      placeId,
      ...(found ? { at: found } : {}),
      ...only(row, [
        "name",
        "role",
        "sex",
        "species",
        "noFigure",
        "years",
        "look",
        "manner",
        "wants",
        "secret",
        "leads",
      ]),
    };
  });
  const checked = checkedEdits(input.game, {
    ...(rows.length
      ? { addedPeople: [...(input.game.edits?.addedPeople ?? []), ...fresh] as WorldEdits["addedPeople"] }
      : {}),
    ...(playerSaid ? { player: player as WorldEdits["player"] } : {}),
  });
  if (!checked.ok) return checked;
  const companions = input.described ? fresh.filter((_, at) => rows[at]!.companion === true).map(({ id }) => id) : [];
  return {
    ok: true,
    value: {
      people: fresh.length ? checked.edits.addedPeople!.slice(-fresh.length) : [],
      ...(playerSaid ? { player: checked.edits.player } : {}),
      ...(companions.length ? { companions: companions.slice(0, STORY_PARTY_MAX) } : {}),
    },
  };
}

function readPlaces(input: WorldPartInput, rows: Row[]): Read {
  const { game } = input;
  const depth = settlementDepth(game);
  const places = new Map(game.world.places.map((place) => [place.id, place]));
  const taken = game.world.places.filter((place) => place.depth >= depth).map((place) => place.at);
  const towns = game.world.places
    .filter((place) => place.depth === depth)
    .map((place) => ({ at: place.at, reach: worldPlaceReach(place) + 0.5 }));
  let n = Math.max(0, ...(game.edits?.added ?? []).map((each) => Number(each.id.slice(1)) || 0));
  const issues: string[] = [];
  const fresh: Row[] = [];
  for (const row of rows) {
    const name = String(row.name ?? "a place");
    const at = game.kit.layers.findIndex((layer) => layer.id === row.layer);
    const near = places.get(String(row.near ?? input.place ?? game.world.startId));
    if (at < depth) issues.push(`"${name}": no layer "${String(row.layer)}" to add a place in.`);
    else if (!near || near.depth !== depth) issues.push(`"${name}": "near" must be the id of a settlement.`);
    else {
      const settlement = at === depth;
      // A village's own pithead or teahouse stands in it, even written as a walk away (live playtest, 2026-12-31: it lay
      // three hours from its washhouse). A burrow, a cave or a den with foes is out in the land, even written as in it
      // (Sonnet builder playtest, 2026-12-31: a badger's burrow was a house on the street).
      const streets = worldStandsInStreets({ name, note: typeof row.note === "string" ? row.note : undefined });
      const wild = isRecord(row.foes) || WILD.test(name);
      const inside =
        !settlement &&
        (row.far === "in" || row.far === undefined ? streets || !wild : row.far === "close" && streets && !wild);
      const cell = inside
        ? near.at
        : cellFor(
            game,
            near.at,
            row.direction,
            row.far,
            taken,
            settlement ? 2 : 1,
            settlement ? [] : towns,
            worldAsksShore(
              [name, row.note, ...(Array.isArray(row.tags) ? row.tags : [])].map((each) =>
                each === undefined ? undefined : String(each),
              ),
            ),
          );
      if (!cell) {
        issues.push(`"${name}": there is no free land near ${near.name}.`);
        continue;
      }
      if (!inside) taken.push(cell);
      fresh.push({
        id: `e${++n}`,
        ...only(
          row,
          settlement
            ? ["name", "layer", "size", "tags", "note", "prosperity"]
            : ["name", "layer", "tags", "note", "sells", "foes"],
        ),
        ...(settlement ? (near.parentId ? { parentId: near.parentId } : {}) : { parentId: near.id }),
        at: { x: cell.x, y: cell.y },
      });
    }
  }
  if (issues.length) return { ok: false, issues };
  const checked = checkedEdits(game, {
    added: [...(game.edits?.added ?? []), ...fresh] as WorldEdits["added"],
  });
  return checked.ok ? { ok: true, value: { places: checked.edits.added!.slice(-fresh.length) } } : checked;
}

function readTown(input: WorldPartInput, data: unknown): Read {
  const plan = isRecord(data) && isRecord(data.plan) ? data.plan : null;
  if (!plan || !input.place) return { ok: false, issues: ['Return {"plan": {...}}.'] };
  const written = only(plan, [
    "size",
    "basis",
    "ground",
    "walled",
    "cathedral",
    "university",
    "houses",
    "fair",
    "stilts",
  ]);
  const others = (input.game.edits?.towns ?? []).filter((each) => each.settlement !== input.place);
  const checked = checkedEdits(input.game, {
    towns: [...others, { settlement: input.place, plan: written }] as WorldEdits["towns"],
  });
  return checked.ok ? { ok: true, value: { plan: checked.edits.towns!.at(-1)!.plan ?? {} } } : checked;
}

const blankStory = { storyVersion: 1 as const };

/** What a described story has beside its quests: the choice it comes down to with an ending for each way, its twists and
 *  how it opens (Sonnet builder playtest, 2027-01-01: two endings and a twist were described, and one ending came of
 *  it). The quests they hang on get the actions that bring them. */
function storyAround(
  written: Row,
  fresh: Row[],
  renamed: ReadonlyMap<string, string>,
  last: Row,
  endings: StoryScript["endings"],
): Pick<StoryScriptInput, "choices" | "twists" | "intro"> {
  const brings = (quest: Row, action: Row) =>
    (quest.reward = [...(Array.isArray(quest.reward) ? quest.reward : []), action]);
  const options = isRecord(written.choice) && Array.isArray(written.choice.options) ? written.choice.options : [];
  const ways = options.filter(isRecord).map((option, at) => {
    const ending = isRecord(option.ending) ? option.ending : {};
    const ends = typeof ending.title === "string" && typeof ending.epilogue === "string";
    const id = `ending-${at + 1}`;
    if (ends) endings.push({ id, title: ending.title as string, epilogue: ending.epilogue as string });
    // (an option is a button's words, which hold no quotes)
    const text = String(option.text ?? "")
      .replace(/["“”|]/gu, "")
      .trim();
    return { id: `way${at + 1}`, text, ...only(option, ["tell"]), ...(ends ? { do: [{ ending: id }] } : {}) };
  });
  if (ways.length) brings(last, { choose: "the-choice" });
  const twists = (Array.isArray(written.twists) ? written.twists.filter(isRecord) : []).slice(0, 3).map((twist, at) => {
    const id = `twist${at + 1}`;
    const questOf = (told: unknown) => fresh.find((quest) => quest.id === (renamed.get(String(told)) ?? told));
    const reveals = questOf(twist.revealAfter) ?? last;
    const hints = questOf(twist.hintAfter);
    if (twist.hint && hints && hints !== reveals) brings(hints, { hint: id });
    // (before the choice, which the truth may bear on)
    reveals.reward = [{ reveal: id }, ...(Array.isArray(reveals.reward) ? reveals.reward : [])];
    return { id, ...only(twist, ["truth", "hint"]) };
  });
  const intro = typeof written.intro === "string" ? written.intro.trim() : "";
  return {
    ...(ways.length
      ? { choices: [{ id: "the-choice", ...only(written.choice as Row, ["text"]), options: ways }] }
      : {}),
    ...(twists.length ? { twists } : {}),
    ...(intro ? { intro: { mode: "guided", text: intro } } : {}),
  } as Pick<StoryScriptInput, "choices" | "twists" | "intro">;
}

function readQuests(input: WorldPartInput, rows: Row[], whole: Row = {}): Read {
  const had = input.story?.quests ?? [];
  const taken = new Set(had.map((quest) => quest.id));
  // Every new quest gets a free id of its own, and what comes after it follows the new name.
  const renamed = new Map<string, string>();
  let n = 0;
  const ids = rows.map((row, at) => {
    do n++;
    while (taken.has(`q${n}`));
    renamed.set(String(row.id ?? `q${at + 1}`), `q${n}`);
    return `q${n}`;
  });
  const fresh = rows.map((row, at) => {
    const quest = only(row, [
      "title",
      "summary",
      "main",
      "companion",
      "from",
      "place",
      "begins",
      "limit",
      "reward",
      "outcomes",
      "onFail",
    ]);
    const after = Array.isArray(row.after) ? row.after : row.after ? [row.after] : [];
    const follows = (each: unknown) => {
      const id = String(isRecord(each) ? each.quest : each);
      const quest = renamed.get(id) ?? id;
      return isRecord(each) && each.is !== undefined ? { ...only(each, ["is", "outcome"]), quest } : quest;
    };
    // One way or a list of them, each written either as the trigger itself or with it under "on".
    const fails = (Array.isArray(row.fails) ? row.fails : [row.fails]).filter(isRecord).map((way) => ({
      on: isRecord(way.on) ? way.on : only(way, ["on", "place", "person", "outcome", "fight", "foe", "thing"]),
      ...only(way, ["tell"]),
    }));
    return {
      id: ids[at],
      ...quest,
      ...(after.length ? { after: after.map(follows) } : {}),
      steps: (Array.isArray(row.steps) ? row.steps.filter(isRecord) : []).map((step) =>
        only(step, ["text", "done", "tell", "limit", "optional", "together", "times"]),
      ),
      ...(fails.length ? { fails } : {}),
    };
  });
  // The last quest of a whole story ends the game, as its maker's words were made into one.
  const endings = [...(input.story?.endings ?? [])];
  const told = input.described
    ? rows
        .map((row) => row.ending)
        .filter(isRecord)
        .at(-1)
    : undefined;
  // (the last of the main questline: a side quest written after it, one that can fail, took the choice and both endings
  // with it, Sonnet builder playtest, 2027-01-01)
  const last = ((fresh as Row[]).filter((quest) => quest.main === true).at(-1) ?? fresh.at(-1)) as Row | undefined;
  const more = input.described && last ? storyAround(whole, fresh, renamed, last, endings) : {};
  if (
    told &&
    last &&
    !more.choices &&
    !endings.length &&
    typeof told.title === "string" &&
    typeof told.epilogue === "string"
  ) {
    endings.push({ id: "the-end", title: told.title, epilogue: told.epilogue });
    last.reward = [...(Array.isArray(last.reward) ? last.reward : []), { ending: "the-end" }];
  }
  const checked = checkStoryScript(input.game, {
    ...blankStory,
    ...input.story,
    ...more,
    endings,
    quests: [...had, ...fresh],
  });
  if (!checked.ok) return checked;
  const { story } = checked;
  return {
    ok: true,
    value: {
      quests: story.quests.slice(-fresh.length),
      ...(endings.length ? { endings: story.endings } : {}),
      ...(more.choices ? { choices: story.choices } : {}),
      ...(more.twists ? { twists: story.twists } : {}),
      ...(more.intro && story.intro ? { intro: story.intro } : {}),
    },
  };
}

function readKnowledge(input: WorldPartInput, rows: Row[]): Read {
  const had = input.story?.knowledge ?? [];
  const taken = new Set(had.map((known) => known.id));
  let n = 0;
  const fresh = rows.map((row) => {
    do n++;
    while (taken.has(`known-${n}`));
    return { id: `known-${n}`, ...only(row, ["person", "keys", "text"]) };
  });
  const checked = checkStoryScript(input.game, { ...blankStory, ...input.story, knowledge: [...had, ...fresh] });
  return checked.ok ? { ok: true, value: { knowledge: checked.story.knowledge.slice(-fresh.length) } } : checked;
}

function readOpening(input: WorldPartInput, data: unknown): Read {
  const text = isRecord(data) && isRecord(data.intro) ? data.intro.text : null;
  if (typeof text !== "string" || !text.trim()) return { ok: false, issues: ['Return {"intro": {"text": "..."}}.'] };
  const checked = checkStoryScript(input.game, {
    ...blankStory,
    ...input.story,
    intro: { mode: "defined", ...input.story?.intro, text: text.trim() },
  });
  return checked.ok ? { ok: true, value: { intro: checked.story.intro! } } : checked;
}

/** What the model wrote, read and checked against the world; or why not, in words it can correct it by. */
export function readWrittenWorldPart(input: WorldPartInput, data: unknown): Read {
  if (input.part === "town") return readTown(input, data);
  if (input.part === "opening") return readOpening(input, data);
  if (input.described && isRecord(data)) {
    if (input.part === "people" && Array.isArray(data.people) && !data.people.length)
      return readPeople(input, [], data.player);
    if (input.part === "places" && Array.isArray(data.places) && !data.places.length)
      return { ok: true, value: { places: [] } };
  }
  const rows = listOf(data, input.part);
  if (!rows) return { ok: false, issues: [`Return {"${input.part}": [...]} with at least one entry.`] };
  if (input.part === "people")
    return readPeople(input, rows, input.described && isRecord(data) ? data.player : undefined);
  if (input.part === "places") return readPlaces(input, rows);
  return input.part === "quests" ? readQuests(input, rows, isRecord(data) ? data : {}) : readKnowledge(input, rows);
}

/** The world with the maker's changes, saved or not, and their story as it stands: what a part is written into. */
export function worldPartDraft(
  game: GameWorld,
  edits: unknown,
  story: unknown,
): { ok: true; game: GameWorld; story: StoryScript | null } | { ok: false; error: string } {
  let edited = game;
  if (edits != null) {
    const parsed = worldEditsSchema.safeParse(edits);
    const issues = parsed.success
      ? worldEditIssues(game, parsed.data)
      : parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
    if (!parsed.success || issues.length) return { ok: false, error: `Fix your changes first: ${issues[0]}` };
    const { edits: _edits, world: _world, frozen: _frozen, compiled: _compiled, ...inputs } = game;
    edited = { ...inputs, edits: parsed.data, world: compileGameWorld({ ...inputs, edits: parsed.data }) };
  }
  if (story == null) return { ok: true, game: edited, story: null };
  const checked = checkStoryScript(edited, story);
  return checked.ok
    ? { ok: true, game: edited, story: checked.story }
    : { ok: false, error: `Finish or fix your story first: ${checked.issues[0]}` };
}
