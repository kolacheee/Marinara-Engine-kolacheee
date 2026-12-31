// Wars between the world's powers, in play (the owner, 2026-12-25: a world acting by itself "should include larger
// conflicts like kingdom v kingdom warring, not just limited to bandit raiding"). The engine's own conflict is one line
// of news after a season's tension; this is a campaign the party can walk into. Tension brews in the open, then armies
// march week by week: a town is marched on, besieged, and falls, burns or is relieved, until one side has had enough.
//
// Not every world has one (the owner, 2026-12-25: war "should make sense for the setting and history", some players "just
// want to play slice of life in some modern city", and elsewhere it is between factions, "vampires v werewolves"). The
// brief says how war fits its setting (`brief.war`); where it says nothing, two sides go to war only over a quarrel the
// world already has: a war in its past, or rivals who can fight one. Who fights comes from the world itself: its realms
// (or their provinces, when there is only one realm), a land past the map's edge coming over it, or rival groups. Its dice are its own, from the
// seed and the week, so the same replies always give the same war. Nothing is decided over the party's head: the town it
// is in waits for the scene, and its home town is neither burned nor taken without a long siege first.
import { worldGatherHash } from "./gather.js";
import { worldPlaceReach } from "./overworld.js";
import { worldRoamGrid } from "./roam.js";
import { worldBeyondGround } from "./beyond.js";
import type { WorldBeyondSide } from "./earth.js";
import { worldStream, type WorldPlace } from "./compile.js";
import type { WorldEngineState } from "./engine.js";
import { WORLD_STEP_DAYS, worldTravelDays } from "./engine.js";
import type { GameWorld } from "./game-world.js";
import { worldHistory } from "./history.js";
import { worldKitArtFamily } from "./art-family.js";

export interface WorldWarFront {
  /** The settlement fought over, and which side attacks it. */
  placeId: string;
  by: 0 | 1;
  /** An army on its way, or before the walls. */
  stage: "march" | "siege";
  /** The week that stage began. */
  since: number;
  /** What the party did here: for the defenders above zero, for the attackers below. */
  help: number;
}

export interface WorldWar {
  id: string;
  /** "lands": realms with armies; "banners": houses, sects or clans with armies; "streets": groups fighting over who
   *  runs a place; "hidden": the same, out of ordinary people's sight. */
  mode: "lands" | "banners" | "streets" | "hidden";
  sides: [string, string];
  /** The side that comes from past the map's edge, and the edge. */
  from?: { side: 0 | 1; edge: WorldBeyondSide };
  cause: string;
  state: "brewing" | "open" | "over";
  /** The week this state began. */
  since: number;
  /** The week it is due to break out, while it brews. */
  due: number;
  /** Above zero the first side is ahead. */
  score: number;
  front?: WorldWarFront;
  /** `day`: when it fell (missing from wars fought before it was kept). */
  taken: Array<{ placeId: string; to: string; burned?: true; day?: number }>;
  /** The towns fought over so far, the last one last: armies look elsewhere before they come back. */
  fought: string[];
  /** Who came out ahead, once it is over; none when nobody did. */
  won?: string;
  /** A hidden war the party has come to know of. */
  known?: true;
  /** The party was told how it could still be stopped, and stopped it. */
  byParty?: true;
}

/** Weeks of peace after a war before another can brew. */
const PEACE_WEEKS = 10;
/** A side this far ahead dictates the peace. */
const DECIDED = 3;
/** The longest a war goes on, in weeks. */
const WAR_WEEKS = 16;
/** Weeks a siege of the party's home lasts before it can end by itself. */
const HOME_WEEKS = 4;
/** Weeks after which any siege is given up. */
const SIEGE_WEEKS = 8;
const DENSITY = { still: 0, slow: 0.4, steady: 0.8, quick: 1 } as const;

const STREETS = new Set(["modern", "jazz_age"]);
/** A setting of streets, where groups fight over neighbourhoods and no army marches. */
export const worldOfStreets = (game: Pick<GameWorld, "kit">): boolean =>
  STREETS.has(worldKitArtFamily(game.kit) ?? "fantasy") || game.kit.id === "cyberpunk";
const armies = (war: Pick<WorldWar, "mode">) => war.mode === "lands" || war.mode === "banners";

type Chance = NonNullable<GameWorld["brief"]["war"]>["chance"];
/** How war fits this world: as its brief says, else only out of its own quarrels, and not at all where the setting has
 *  no violence in it. */
export function worldWarChance(game: Pick<GameWorld, "kit" | "brief" | "edits">): Chance {
  if (game.edits?.cozy) return "never";
  return game.brief.war?.chance ?? (game.kit.change.kinds.conflict.on ? "grounds" : "never");
}
/** Whether raids, robbers and open fighting belong in this world's news at all. */
export const worldHasStrife = (game: Pick<GameWorld, "kit" | "brief" | "edits">): boolean =>
  game.kit.change.kinds.conflict.on && worldWarChance(game) !== "never";

const PEACEFUL =
  /slice[\s-]+of[\s-]+life|\bco[sz]y\b|\bwholesome\b|\biyashikei\b|\blow[\s-]stakes\b|\brom[\s-]?com\b|\bsitcom\b|\bfarming sim|\bno (?:wars?|combat|fighting|violence)\b/iu;
/** Whether what the player asked for leaves no room for a war. */
export const worldWarUnwanted = (text: string): boolean =>
  PEACEFUL.test(text) && !/\bwar(?:s|ring|time)?\b/iu.test(text.replace(/\bno wars?\b/giu, ""));

/** Groups that live beside each other and never take up arms: homes, shops, clubs. */
const PEACEABLE =
  /^(?:family|household|company|(?:street_)?clinic|school)$|shop|caf|restaurant|^club|_club|(?:^|jazz_)band$|team|newspaper|media|university|school_|academy|department_store|^inn$|tea_?house|speakeasy|food_stall|neighborhood|community|embassy|monastery/u;
/** Whether a group could go to war: a pack, a court, a gang or a house, not a café. */
export const worldGroupFights = (game: Pick<GameWorld, "brief">, name: string, added?: { kind: string }): boolean => {
  const kind = added?.kind ?? game.brief.groups.find((group) => group.name === name)?.kind;
  return kind === undefined || !PEACEABLE.test(kind);
};

const settlementsOf = (game: GameWorld) =>
  game.world.places.filter((place) => place.rank !== undefined && !place.byHand);

/** A place and all it lies in, the place first. */
function aboveOf(game: GameWorld, place: WorldPlace): WorldPlace[] {
  const chain: WorldPlace[] = [];
  for (let at: WorldPlace | undefined = place; at;) {
    chain.push(at);
    const up: string | null = at.parentId;
    at = up ? game.world.places.find((each) => each.id === up) : undefined;
  }
  return chain;
}

/** The realm a settlement lies in by the map, at a depth of the tree. */
function realmOf(game: GameWorld, place: WorldPlace, depth: number): string | undefined {
  const at = aboveOf(game, place).find((each) => each.depth <= depth);
  return at && at.depth === depth && at.id !== place.id ? at.name : undefined;
}

/** Who holds a settlement in a war of this kind: whoever took it, else the realm it lies in or the group that keeps it. */
export function worldHolder(
  game: GameWorld,
  state: Pick<WorldEngineState, "keepers" | "held">,
  war: Pick<WorldWar, "mode" | "sides">,
  placeId: string,
): string | undefined {
  const taken = state.held?.[placeId];
  if (taken) return taken;
  if (war.mode !== "lands") return state.keepers[placeId];
  const place = game.world.places.find((each) => each.id === placeId);
  return (
    place &&
    aboveOf(game, place)
      .reverse()
      .find((each) => war.sides.includes(each.name))?.name
  );
}

type Sides = Pick<WorldWar, "mode" | "sides" | "from">;

/** How two groups of this setting fight. */
const groupMode = (game: GameWorld): WorldWar["mode"] =>
  (game.brief.war?.hidden ?? game.kit.cultures.some((culture) => culture.id === "hidden"))
    ? "hidden"
    : worldOfStreets(game)
      ? "streets"
      : "banners";

/** The two sides the setting itself names, when the world holds both. */
function namedSides(
  game: GameWorld,
  state: WorldEngineState,
  asked: readonly string[] | undefined = game.brief.war?.sides,
): Sides | undefined {
  if (!asked) return undefined;
  const places = asked.map((name) =>
    game.world.places.find(
      (place) => place.depth <= startDepth(game) && place.name.toLowerCase() === name.toLowerCase(),
    ),
  );
  const [a, b] = places;
  if (a && b)
    return a.id === b.id || aboveOf(game, a).includes(b) || aboveOf(game, b).includes(a)
      ? undefined
      : { mode: "lands", sides: [a.name, b.name] };
  const powers = [...game.brief.groups, ...state.groups, ...game.brief.peoples];
  const sides = asked.map((name) => {
    const known = powers.find((each) => each.name.toLowerCase() === name.toLowerCase());
    // two sides only the setting speaks of fight as groups do; a realm or a town against one of them has no armies here
    return known ? (state.gone.includes(known.name) ? undefined : known.name) : a || b ? undefined : name;
  });
  return sides[0] && sides[1] && sides[0] !== sides[1]
    ? { mode: groupMode(game), sides: [sides[0], sides[1]] }
    : undefined;
}
const startDepth = (game: GameWorld) =>
  Math.max(0, ...game.world.places.filter((place) => place.rank !== undefined).map((place) => place.depth));

/** Years an old war is still held against the other side. */
const GRUDGE_YEARS = 80;
/** What two sides have against each other already: wars in living memory, and rivals seated in each. None, no war. */
function groundsOf(game: GameWorld, pair: Sides): number {
  const byId = new Map(game.world.places.map((place) => [place.id, place]));
  const named = new Map(game.world.places.map((place) => [place.name.toLowerCase(), place]));
  const sidesOf = (place: WorldPlace | undefined) =>
    place && pair.mode === "lands"
      ? aboveOf(game, place).flatMap((each) => (pair.sides.includes(each.name) ? [each.name] : []))
      : [];
  const seated = (name: string) => {
    const seat = game.brief.groups.find((group) => group.name === name)?.seat;
    return [...(pair.sides.includes(name) ? [name] : []), ...sidesOf(seat ? named.get(seat.toLowerCase()) : undefined)];
  };
  const wars = worldHistory(game).events.filter(
    (event) =>
      event.kind === "conflict" &&
      !event.real &&
      (event.severe || event.fixed || event.brewing) &&
      event.yearsAgo <= GRUDGE_YEARS &&
      new Set([
        ...pair.sides.filter((side) => event.text.includes(side)),
        ...event.places.flatMap((id) => sidesOf(byId.get(id))),
        ...event.groups.flatMap(seated),
      ]).size > 1,
  ).length;
  const rivals = [...game.brief.groups, ...game.brief.peoples].some((one) =>
    one.rivals.some((rival) => {
      const [a, b] = [seated(one.name), seated(rival)];
      return pair.sides.every((side) => a.includes(side) || b.includes(side)) && a.some((side) => !b.includes(side));
    }),
  );
  return wars + (rivals ? 1 : 0);
}

/** The pairs of powers this world could see at war. */
function pairsOf(game: GameWorld, state: WorldEngineState): Sides[] {
  const towns = settlementsOf(game).filter((place) => !state.ruined.includes(place.id));
  const mode = groupMode(game);
  const keeping = new Set(towns.flatMap((place) => state.keepers[place.id] ?? []));
  const pairs: Sides[] = [];
  const met = new Set<string>();
  for (const group of game.brief.groups)
    for (const rival of group.rivals) {
      const sides = [group.name, rival].sort() as [string, string];
      const key = sides.join("|");
      if (met.has(key) || sides.some((side) => state.gone.includes(side) || !worldGroupFights(game, side))) continue;
      met.add(key);
      if (sides.some((side) => keeping.has(side))) pairs.push({ mode, sides });
    }
  // The real nations of an Earth world are not sent to war with each other, and no army marches on a setting of streets.
  if (game.brief.earth || worldOfStreets(game) || mode === "hidden") return pairs;
  const at = (depth: number) => [...new Set(towns.flatMap((place) => realmOf(game, place, depth) ?? []))].sort();
  const realms = at(0);
  const powers = realms.length > 1 ? realms : at(1);
  powers.forEach((a, i) => powers.slice(i + 1).forEach((b) => pairs.push({ mode: "lands", sides: [a, b] })));
  // One realm alone on the map: a neighbour may come over its edge, as often as its own provinces fall out.
  if (realms.length === 1 && powers.length) {
    for (const land of worldBeyondGround(game).lands) {
      const name = land.sea ? undefined : land.names[0];
      if (name && !realms.includes(name))
        pairs.push({ mode: "lands", sides: [name, realms[0]!], from: { side: 0, edge: land.side } });
    }
  }
  return pairs;
}

const LAND_CAUSES = [
  "an old claim to {place}",
  "the tolls on the road to {place}",
  "a broken marriage pact",
  "raids across the border near {place}",
  "a murdered envoy",
  "two bad harvests and the stores of {place}",
];
const STREET_CAUSES = [
  "who runs {place}",
  "a deal in {place} that went bad",
  "a killing nobody has owned up to",
  "money that went missing",
];

function begin(game: GameWorld, state: WorldEngineState, step: number, random: () => number): WorldWar | undefined {
  // The war the setting is about comes first; later ones grow out of what is between its powers.
  const asked = (state.wars ?? []).length ? undefined : namedSides(game, state);
  const pairs = asked ? [asked] : pairsOf(game, state);
  // Powers with more between them fight sooner, and those with nothing between them never do.
  const weights = pairs.map((pair) => (asked ? 1 : groundsOf(game, pair)));
  if (!weights.some((weight) => weight > 0)) return undefined;
  let left = random() * weights.reduce((sum, weight) => sum + weight, 0);
  const pair = pairs[weights.findIndex((weight) => (left -= weight) < 0)] ?? pairs.at(-1)!;
  const towns = settlementsOf(game).filter((place) => worldHolder(game, state, pair, place.id));
  const over = towns[Math.floor(random() * towns.length)]?.name ?? pair.sides[1];
  const causes = armies(pair) ? LAND_CAUSES : STREET_CAUSES;
  const war: WorldWar = {
    id: `w${(state.wars ?? []).length + 1}`,
    ...pair,
    cause:
      (asked && game.brief.war?.over?.replace(/[.\s]+$/u, "")) ||
      causes[Math.floor(random() * causes.length)]!.replace("{place}", over),
    state: "brewing",
    since: step,
    due: step + 2 + Math.floor(random() * 3),
    score: 0,
    taken: [],
    fought: [],
  };
  (state.wars ??= []).push(war);
  return war;
}

/** The town of a side its enemy can best get at. */
function target(game: GameWorld, state: WorldEngineState, war: WorldWar, by: 0 | 1, random: () => number) {
  const enemy = war.sides[1 - by]!;
  const towns = settlementsOf(game).filter((place) => !state.ruined.includes(place.id));
  const held = towns.filter((place) => worldHolder(game, state, war, place.id) === enemy);
  // Two groups (or peoples) who keep nothing yet fight over ground that is neither's.
  const theirs =
    held.length || war.mode === "lands"
      ? held
      : towns.filter((place) => !war.sides.includes(worldHolder(game, state, war, place.id) ?? ""));
  const ours = towns.filter((place) => worldHolder(game, state, war, place.id) === war.sides[by]);
  const { width, height } = game.world;
  const edge = war.from?.side === by ? war.from.edge : undefined;
  const reach = (place: WorldPlace) => {
    const roads = ours.map((from) => worldTravelDays(game, from.id).get(place.id) ?? 60);
    const over =
      edge === "north"
        ? place.at.y
        : edge === "south"
          ? height - place.at.y
          : edge === "west"
            ? place.at.x
            : edge === "east"
              ? width - place.at.x
              : 99;
    return Math.min(99, over, ...roads);
  };
  const near = theirs
    .map((place) => ({
      place,
      far: (reach(place) + (war.fought.slice(-3).includes(place.id) ? 12 : 0)) * (0.8 + random() * 0.4),
    }))
    .sort((a, b) => a.far - b.far);
  return near[0]?.place;
}

/** What happened to a place, in the words of the war's kind. */
const ARMIES_TOLD = {
  brewing: (a: string, b: string, cause: string) =>
    `${a} and ${b} are calling up men over ${cause}. People talk of war.`,
  open: (a: string, b: string, cause: string) => `${a} and ${b} are at war over ${cause}.`,
  march: (a: string, place: string) => `An army of ${a} is marching on ${place}.`,
  siege: (a: string, place: string) => `${a} has laid siege to ${place}.`,
  fell: (a: string, place: string) => `${place} has fallen to ${a}.`,
  burned: (a: string, place: string) => `${a} took ${place} and burned it.`,
  held: (a: string, place: string) => `${place} has held: the army of ${a} has broken off its siege.`,
  peace: (a: string, b: string) => `${a} and ${b} have made peace; neither can say it won.`,
  won: (a: string, b: string) => `The war is over. ${b} has sued for peace, on ${a}'s terms.`,
} as const;
const TOLD = {
  lands: ARMIES_TOLD,
  banners: ARMIES_TOLD,
  streets: {
    brewing: (a: string, b: string, cause: string) =>
      `There is bad blood between ${a} and ${b} over ${cause}. People expect trouble.`,
    open: (a: string, b: string, cause: string) => `${a} and ${b} are in open war over ${cause}.`,
    march: (a: string, place: string) => `${a} is moving its people into ${place}.`,
    siege: (a: string, place: string) => `${place} is being fought over, street by street; ${a} means to have it.`,
    fell: (a: string, place: string) => `${a} runs ${place} now.`,
    burned: (a: string, place: string) => `${a} runs ${place} now.`,
    held: (a: string, place: string) => `${a} has been driven out of ${place}.`,
    peace: (a: string, b: string) => `${a} and ${b} have agreed a truce.`,
    won: (a: string, b: string) => `The war is over. ${b} has given in to ${a}.`,
  },
  hidden: {
    brewing: (a: string, b: string, cause: string) =>
      `The quarrel between ${a} and ${b} over ${cause} is coming to a head, out of ordinary people's sight.`,
    open: (a: string, b: string, cause: string) =>
      `${a} and ${b} are at war over ${cause}, and keep it from everyone else.`,
    march: (a: string, place: string) => `${a} is moving its own into ${place}, a few at a time.`,
    siege: (a: string, place: string) => `${place} is being fought over in the dark; ${a} means to have it.`,
    fell: (a: string, place: string) => `${place} is ${a}'s ground now, whoever sits in its offices.`,
    burned: (a: string, place: string) => `${place} is ${a}'s ground now, whoever sits in its offices.`,
    held: (a: string, place: string) => `${a} has been driven out of ${place}.`,
    peace: (a: string, b: string) => `${a} and ${b} have sworn a truce.`,
    won: (a: string, b: string) => `The war is over. ${b} has bent the knee to ${a}.`,
  },
} as const;

type State = WorldEngineState & {
  arrivals?: Array<{ placeId: string; origin: string; kind: "refugees" | "settlers"; day: number }>;
  homes?: Array<{ placeId: string }>;
};

/** News of a hidden war reaches nobody who doesn't know of the war. */
const quiet = (war: WorldWar | undefined) => (war?.mode === "hidden" ? { hiddenWar: war.id } : {});

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/** Ends the fight over the front one way, whoever decided it: a week's dice, or the party. */
export function worldFrontEnds(
  game: GameWorld,
  state: State,
  war: WorldWar,
  falls: boolean,
  day: number,
  burn = false,
  /** Told in the story's own words, which are the news of it. */
  told = false,
) {
  const front = war.front;
  if (!front) return;
  const place = game.world.places.find((each) => each.id === front.placeId);
  const attacker = war.sides[front.by];
  const words = TOLD[war.mode];
  delete war.front;
  war.fought.push(front.placeId);
  war.score += (front.by === 0) === falls ? 1 : -1;
  if (!place) return;
  const say = (text: string) =>
    told || state.news.push({ day, kind: "conflict", text, placeId: place.id, severe: true, ...quiet(war) });
  if (!falls) {
    state.fortune[place.id] = clamp((state.fortune[place.id] ?? 50) + 4, 0, 100);
    say(words.held(attacker, place.name));
    return;
  }
  war.taken.push({ placeId: place.id, to: attacker, day, ...(burn ? { burned: true as const } : {}) });
  (state.held ??= {})[place.id] = attacker;
  if (war.mode === "streets" || war.mode === "banners") state.keepers[place.id] = attacker;
  state.fortune[place.id] = clamp((state.fortune[place.id] ?? 50) - 25, 0, 100);
  if (burn && !state.ruined.includes(place.id)) state.ruined.push(place.id);
  say(burn ? words.burned(attacker, place.name) : words.fell(attacker, place.name));
  if (!armies(war)) return;
  const ways = worldTravelDays(game, place.id);
  const shelter = settlementsOf(game)
    .filter((each) => each.id !== place.id && !state.ruined.includes(each.id))
    .filter((each) => worldHolder(game, state, war, each.id) !== attacker && ways.has(each.id))
    .sort((a, b) => ways.get(a.id)! - ways.get(b.id)!)[0];
  if (shelter) (state.arrivals ??= []).push({ placeId: shelter.id, origin: place.name, kind: "refugees", day });
}

const RELIEVED =
  /\b(?:reliev(?:ed|es)|(?:broke|lifted|raised|ended|abandoned) (?:the|its|their) siege|siege (?:is|was) (?:broken|lifted|over)|withdr(?:ew|awn|aws)|dr(?:ove|iven|ives) (?:off|out|back)|beaten back|fell back|has held|holds out|retak(?:en|es)|retook|freed|liberated|free again)\b/iu;
const FELL = /\b(?:has fallen|fell to|falls to|was taken|(?:took|captured|stormed|sacked|seized|overran|burned) )/iu;
/**
 * What the Game Master tells of a fight the war is about, taken as the war's own turn, so the story and the Journal keep
 * to one war (Sonnet company playtest, 2026-12-25: a column relieved a town in the story while the Journal had it fall).
 */
export function worldWarTold(game: GameWorld, state: State, placeId: string, text: string, day: number): boolean {
  const war = worldWarNow(state);
  if (!war || war.state !== "open") return false;
  const relieved = RELIEVED.test(text);
  if (war.front?.placeId === placeId) {
    if (!relieved && !FELL.test(text)) return false;
    worldFrontEnds(game, state, war, !relieved, day, false, true);
    return true;
  }
  const taken = war.taken.filter((each) => each.placeId === placeId).at(-1);
  if (!relieved || !taken || taken.burned || state.held?.[placeId] !== taken.to) return false;
  delete state.held[placeId];
  if (state.keepers[placeId] === taken.to) state.keepers[placeId] = war.sides.find((side) => side !== taken.to)!;
  war.taken.splice(war.taken.indexOf(taken), 1);
  war.score += taken.to === war.sides[0] ? -1 : 1;
  return true;
}

/** A war's end: by who is ahead, or as a truce. */
export function worldWarEnds(state: WorldEngineState, war: WorldWar, step: number, day: number, byParty = false) {
  const words = TOLD[war.mode];
  const ahead = war.score >= 2 ? 0 : war.score <= -2 ? 1 : undefined;
  war.state = "over";
  war.since = step;
  delete war.front;
  if (byParty) war.byParty = true;
  if (ahead !== undefined) war.won = war.sides[ahead];
  state.news.push({
    day,
    kind: "conflict",
    severe: true,
    ...quiet(war),
    text:
      ahead === undefined
        ? words.peace(war.sides[0], war.sides[1])
        : words.won(war.sides[ahead], war.sides[1 - ahead]!),
  });
}

/** How likely a war is where nothing says one is coming: at the start of play (brewing or open, and open alone), and in
 *  a week of peace. */
const ODDS = {
  never: undefined,
  rare: { start: 0, open: 0, week: 0.01 },
  grounds: { start: 0.4, open: 0.1, week: 0.06 },
  coming: { start: 1, open: 0, week: 0.06 },
  open: { start: 1, open: 1, week: 0.06 },
} as const;
/** How fast its wars go. One the setting asks for goes on even where nothing else in the world is violent. */
const pace = (game: GameWorld) => DENSITY[game.kit.change.pace];

/** How the world stands when play begins: at war or close to it where its setting or its quarrels say so. */
export function worldWarAtStart(game: GameWorld, state: WorldEngineState): void {
  const chance = worldWarChance(game);
  const odds = ODDS[chance];
  if (!odds) return;
  const density = chance === "grounds" ? pace(game) : 1;
  const random = worldStream(game.seed, "war", "start");
  const roll = random();
  if (roll >= odds.start * density) return;
  const war = begin(game, state, 0, random);
  if (!war) return;
  const words = TOLD[war.mode];
  const open = roll < odds.open * density;
  if (open) war.state = "open";
  state.news.push({
    day: 0,
    kind: "conflict",
    text: (open ? words.open : words.brewing)(war.sides[0], war.sides[1], war.cause),
    ...(open ? { severe: true as const } : {}),
    ...quiet(war),
  });
}

/** A war a maker's story starts, out in the open at once: between two lands or two groups, in place of one only brewing. */
export function worldWarBegins(
  game: GameWorld,
  state: WorldEngineState,
  sides: [string, string],
  over: string | undefined,
  day: number,
): void {
  const pair = namedSides(game, state, sides);
  if (!pair) return;
  const wars = (state.wars ??= []);
  for (const war of wars) if (war.state === "brewing") war.state = "over";
  const step = Math.floor(day / WORLD_STEP_DAYS);
  const cause = over?.replace(/[.\s]+$/u, "") || (armies(pair) ? "an old quarrel over land" : "an old quarrel");
  const war: WorldWar = {
    id: `w${wars.length + 1}`,
    ...pair,
    cause,
    state: "open",
    since: step,
    due: step,
    score: 0,
    known: true,
    taken: [],
    fought: [],
  };
  wars.push(war);
  state.news.push({
    day,
    kind: "conflict",
    severe: true,
    text: TOLD[war.mode].open(war.sides[0], war.sides[1], war.cause),
  });
}

/** One week of the world's war. `partyAt`: nothing is decided where the party is. */
export function stepWar(game: GameWorld, state: State, step: number, day: number, partyAt: string | undefined): void {
  const odds = ODDS[worldWarChance(game)];
  const density = pace(game);
  if (!odds || (!density && !worldWarNow(state))) return;
  const random = worldStream(game.seed, "war", String(step));
  const war = (state.wars ?? []).find((each) => each.state !== "over");
  const say = (text: string, placeId?: string, severe = false, about = war) =>
    state.news.push({
      day,
      kind: "conflict",
      text,
      ...(placeId ? { placeId } : {}),
      ...(severe ? { severe: true as const } : {}),
      ...quiet(about),
    });
  if (!war) {
    const last = Math.max(0, ...(state.wars ?? []).map((each) => each.since));
    if (step - last < PEACE_WEEKS || random() >= odds.week * density) return;
    const next = begin(game, state, step, random);
    if (next) say(TOLD[next.mode].brewing(next.sides[0], next.sides[1], next.cause), undefined, false, next);
    return;
  }
  const words = TOLD[war.mode];
  if (war.state === "brewing") {
    if (step < war.due) return;
    war.state = "open";
    war.since = step;
    say(words.open(war.sides[0], war.sides[1], war.cause), undefined, true);
    return;
  }
  const front = war.front;
  const home = (id: string) => id === game.world.startId || (state.homes ?? []).some((each) => each.placeId === id);
  if (front) {
    const place = game.world.places.find((each) => each.id === front.placeId);
    if (!place || state.ruined.includes(front.placeId)) {
      delete war.front;
      return;
    }
    if (front.stage === "march") {
      front.stage = "siege";
      front.since = step;
      say(words.siege(war.sides[front.by], place.name), place.id, true);
      return;
    }
    const weeks = step - front.since;
    // Where the party is, a siege wears the town down but never to nothing: its own weeks don't mend it meanwhile.
    const fortune = state.fortune[place.id] ?? 50;
    state.fortune[place.id] = clamp(fortune - 7, front.placeId === partyAt ? Math.min(fortune, 30) : 0, 100);
    // An army can't lie before a town for ever, whoever is in it.
    if (weeks >= SIEGE_WEEKS) return worldFrontEnds(game, state, war, false, day);
    if (front.placeId === partyAt || weeks < (home(front.placeId) ? HOME_WEEKS : 1)) return;
    const roll = random();
    const falls = clamp(0.25 + 0.12 * weeks - 0.04 * (place.rank ?? 1) - 0.2 * front.help, 0.02, 0.9);
    const holds = clamp(0.2 + 0.05 * weeks + 0.2 * front.help, 0.02, 0.9);
    if (roll < falls) {
      const burn = armies(war) && (place.rank ?? 0) <= 1 && place.id !== partyAt && !home(place.id) && random() < 0.35;
      worldFrontEnds(game, state, war, true, day, burn);
    } else if (roll > 1 - holds) worldFrontEnds(game, state, war, false, day);
    return;
  }
  if (Math.abs(war.score) >= DECIDED || step - war.since >= WAR_WEEKS) {
    worldWarEnds(state, war, step, day);
    return;
  }
  // Whoever is ahead presses on, mostly. A side with nothing on the map to lose is only ever the attacker.
  const by: 0 | 1 = random() < 0.5 + 0.12 * war.score ? 0 : 1;
  const first = target(game, state, war, by, random);
  const place = first ?? target(game, state, war, by === 0 ? 1 : 0, random);
  if (!place) {
    worldWarEnds(state, war, step, day);
    return;
  }
  war.front = { placeId: place.id, by: first ? by : by === 0 ? 1 : 0, stage: "march", since: step, help: 0 };
  say(words.march(war.sides[war.front.by], place.name), place.id);
}

/** The war there is now, or the last one within the season. */
export const worldWarNow = (state: Pick<WorldEngineState, "wars">): WorldWar | undefined =>
  (state.wars ?? []).find((war) => war.state !== "over");

/** What a war does to a settlement: under siege (or fought over), next on an army's road, or in a land at war. */
export type WorldWarTown = "siege" | "threatened" | "wartime";
export function worldWarTown(
  game: GameWorld,
  state: Pick<WorldEngineState, "wars" | "keepers" | "held">,
  placeId: string | undefined,
): WorldWarTown | undefined {
  const war = worldWarNow(state);
  if (!war || war.state !== "open" || !placeId) return undefined;
  if (war.front?.placeId === placeId) return war.front.stage === "siege" ? "siege" : "threatened";
  return war.sides.includes(worldHolder(game, state, war, placeId) ?? "") ? "wartime" : undefined;
}

/** The same, for all a war of armies does to roads, prices and safety; gangs and hidden courts leave shops open. */
export function worldWarFelt(...[game, state, placeId]: Parameters<typeof worldWarTown>): WorldWarTown | undefined {
  const war = worldWarNow(state);
  return war && armies(war) ? worldWarTown(game, state, placeId) : undefined;
}

/** Whether ordinary people, and so the party, can know of a war. */
export const worldWarKnown = (war: Pick<WorldWar, "mode" | "known">): boolean => war.mode !== "hidden" || !!war.known;

/** What food and goods cost in such a town, beside the usual. */
export const WORLD_WAR_PRICES: Readonly<Record<WorldWarTown, number>> = { siege: 2.5, threatened: 1.4, wartime: 1.15 };

/** Where the army is between two weeks: the front's town, and how near it has come (1: before the walls). */
export function worldWarFronts(
  game: GameWorld,
  state: WorldEngineState,
): Array<{
  war: string;
  placeId: string;
  by: string;
  against: string;
  stage: WorldWarFront["stage"];
  /** No army and no camp: a fight for a place's streets. */
  streets?: true;
}> {
  const war = worldWarNow(state);
  if (!war?.front || war.state !== "open") return [];
  const { placeId, by, stage } = war.front;
  return game.world.places.some((place) => place.id === placeId)
    ? [
        {
          war: war.id,
          placeId,
          by: war.sides[by],
          against: war.sides[1 - by]!,
          stage,
          ...(armies(war) ? {} : { streets: true as const }),
        },
      ]
    : [];
}

/** Where an army camps before a settlement: dry open ground a little past its houses, on the side the seed gives. */
export function worldCampSpot(
  game: GameWorld,
  town: Pick<WorldPlace, "at" | "id" | "rank">,
): { x: number; y: number } | undefined {
  const grid = worldRoamGrid(game);
  const { width, height } = game.world;
  const turn = worldGatherHash(game.seed, Math.round(town.at.x), Math.round(town.at.y), 239) * Math.PI * 2;
  for (let far = worldPlaceReach(town) + 1.2; far < 8; far += 0.8)
    for (let k = 0; k < 12; k++) {
      const angle = turn + (k / 12) * Math.PI * 2;
      const [x, y] = [town.at.x + Math.cos(angle) * far, town.at.y + Math.sin(angle) * far];
      if (x < 1 || y < 1 || x > width - 2 || y > height - 2) continue;
      if (grid.days[Math.round(y) * width + Math.round(x)]) return { x, y };
    }
  return undefined;
}

/** Whether word that a town fell has had time to reach a settlement. */
export function worldWarTakenHeard(
  game: GameWorld,
  state: Pick<WorldEngineState, "day">,
  taken: WorldWar["taken"][number],
  homeId: string | undefined,
): boolean {
  if (!homeId || taken.day === undefined || taken.placeId === homeId) return true;
  return taken.day + (worldTravelDays(game, homeId).get(taken.placeId) ?? 14) <= state.day;
}

/** The war, for the Game Master: how it stands, what it means here, and how to record what the party does. */
export function worldWarLines(game: GameWorld, state: WorldEngineState, homeId: string | undefined): string[] {
  const war = worldWarNow(state);
  if (!war) return [];
  const nameOf = (id: string) => game.world.places.find((place) => place.id === id)?.name ?? id;
  const [a, b] = war.sides;
  const week = Math.floor(state.day / 7);
  const field = armies(war);
  const secret =
    war.mode === "hidden"
      ? [
          `- That war is hidden: ordinary people see only its edges (a disappearance, a closed street, a story in the paper that makes no sense). ${war.known ? "The party knows of it." : `The party has not been told: let it find signs, never the whole at once. Once it learns who fights whom, or if its own nature means it always knew, record [world: war="${war.id}" known="yes"].`}`,
        ]
      : [];
  if (war.state === "brewing")
    return [
      ...secret,
      `- War is coming [${war.id}]: ${a} and ${b} are close to it over ${war.cause}. It breaks out within weeks unless something real stops it. Show it building: ${field ? "recruiters, hoarding, families choosing sides" : war.mode === "hidden" ? "watchers on corners, debts called in, a truce broken in small ways" : "beatings, shops made to pay twice, friends who stop talking"}. If the party truly settles it, record [world: war="${war.id}" peace="yes" note="how"].`,
    ];
  const ahead = war.score > 0 ? `${a} is ahead` : war.score < 0 ? `${b} is ahead` : "neither side is ahead";
  const front = war.front;
  const lines = [
    `- War [${war.id}]: ${a} against ${b} over ${war.cause}, for ${Math.max(1, week - war.since)} weeks; ${ahead}.${
      war.taken.length
        ? ` So far: ${war.taken
            .slice(-4)
            .map(
              (each) =>
                `${each.to} ${each.burned ? "burned" : "took"} ${nameOf(each.placeId)}${worldWarTakenHeard(game, state, each, homeId) ? "" : " (no word of it has reached here yet)"}`,
            )
            .join(", ")}.`
        : ""
    }${
      front
        ? ` Now: ${war.sides[front.by]} ${front.stage === "siege" ? (field ? "is besieging" : "is fighting for") : "is moving on"} ${nameOf(front.placeId)}.${
            field && front.stage === "siege"
              ? " Whoever goes there finds it so: the camp and its pickets on the road, shut gates, few people out. Getting in or out takes leave, nerve or a bribe."
              : ""
          }`
        : ""
    }`,
    ...secret,
  ];
  const here = worldWarTown(game, state, homeId);
  if (here === "siege")
    lines.push(
      field
        ? `- The party's town is under siege: gates shut, food dear, the enemy's camp outside. Nothing here is decided without the party; let it fight, slip out, carry word, treat with either side or bear it.`
        : `- The party's town is being fought over: ${war.mode === "hidden" ? "attacks after dark, people missing, both sides watching who the party talks to" : "shutters down, streets to avoid, both sides asking whose friend you are"}. Nothing here is decided without the party.`,
    );
  else if (here === "threatened")
    lines.push(
      field
        ? `- The enemy will be here within the week: people pack, lay in food or drill. The party may help, or be gone.`
        : `- ${war.sides[front!.by]} is moving in here: new faces, old scores, quiet warnings. The party may help, or be gone.`,
    );
  else if (here === "wartime")
    lines.push(
      field
        ? `- This place is on one side of the war: prices are up, some of its people are away fighting, and strangers are asked where they come from.`
        : `- This place is one side's ground: its people keep an eye on strangers, and the other side's are not welcome.`,
    );
  lines.push(
    `- When the party does something that bears on the war (${field ? "runs food into a siege, breaks a camp, carries a plan, kills a captain, fights in the line" : "carries a warning, breaks a hideout, turns somebody, takes down a leader"}), record it: [world: war="${war.id}" side="${a}" by="1" note="what it did"], side being who gained, by "1" for a real help and "2" for what decides the fight for the town it is in. The war goes on by itself each week, and nobody in it waits for the party. Do not end the war, take a town or burn one in words alone.${field ? " On roads near the fighting the party meets what a war sends down them: patrols, foragers, carts of wounded, families on foot, men who have run." : ""} It is the background to the party's own story, not a call to join: a player busy with something else is left to it.`,
  );
  return lines;
}
