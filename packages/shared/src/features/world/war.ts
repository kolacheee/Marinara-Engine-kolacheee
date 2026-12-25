// Wars between the world's powers, in play (the owner, 2026-12-25: a world acting by itself "should include larger
// conflicts like kingdom v kingdom warring, not just limited to bandit raiding"). The engine's own conflict is one line
// of news after a season's tension; this is a campaign the party can walk into. Tension brews in the open, then armies
// march week by week: a town is marched on, besieged, and falls, burns or is relieved, until one side has had enough.
//
// Who fights comes from the world itself: its realms (or their provinces, when there is only one realm), a land past the
// map's edge coming over it, or, in settings of streets and companies, two rival groups. Its dice are its own, from the
// seed and the week, so the same replies always give the same war. Nothing is decided over the party's head: the town it
// is in waits for the scene, and its home town is neither burned nor taken without a long siege first.
import { worldGatherHash } from "./gather.js";
import { worldPlaceReach } from "./overworld.js";
import { worldRoamGrid } from "./roam.js";
import { worldBeyondGround } from "./beyond.js";
import type { WorldBeyondSide } from "./earth.js";
import { worldStream, type WorldPlace } from "./compile.js";
import type { WorldEngineState } from "./engine.js";
import { worldTravelDays } from "./engine.js";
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
  /** "lands": realms with armies; "streets": groups fighting over who runs a place. */
  mode: "lands" | "streets";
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
const modeOf = (game: GameWorld): WorldWar["mode"] =>
  STREETS.has(worldKitArtFamily(game.kit) ?? "fantasy") || game.kit.id === "cyberpunk" ? "streets" : "lands";

const settlementsOf = (game: GameWorld) =>
  game.world.places.filter((place) => place.rank !== undefined && !place.byHand);

/** The realm a settlement lies in by the map, at a depth of the tree. */
function realmOf(game: GameWorld, place: WorldPlace, depth: number): string | undefined {
  let at: WorldPlace | undefined = place;
  while (at && at.depth > depth) {
    const up: string | null = at.parentId;
    at = up ? game.world.places.find((each) => each.id === up) : undefined;
  }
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
  if (war.mode === "streets") return state.keepers[placeId];
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place) return undefined;
  for (let depth = 0; depth < place.depth; depth++) {
    const realm = realmOf(game, place, depth);
    if (realm && war.sides.includes(realm)) return realm;
  }
  return undefined;
}

type Sides = Pick<WorldWar, "mode" | "sides" | "from">;

/** The pairs of powers this world could see at war. */
function pairsOf(game: GameWorld, state: WorldEngineState): Sides[] {
  const towns = settlementsOf(game).filter((place) => !state.ruined.includes(place.id));
  const mode = modeOf(game);
  // the real nations of an Earth world are not sent to war with each other
  if (mode === "lands" && game.brief.earth) return [];
  if (mode === "streets") {
    const keeping = new Set(towns.flatMap((place) => state.keepers[place.id] ?? []));
    return game.brief.groups.flatMap((group) =>
      group.rivals
        .filter((rival) => group.name < rival && !state.gone.includes(group.name) && !state.gone.includes(rival))
        .filter((rival) => keeping.has(group.name) || keeping.has(rival))
        .map((rival) => ({ mode, sides: [group.name, rival] as [string, string] })),
    );
  }
  const pairs: Sides[] = [];
  const at = (depth: number) => [...new Set(towns.flatMap((place) => realmOf(game, place, depth) ?? []))].sort();
  const realms = at(0);
  const powers = realms.length > 1 ? realms : at(1);
  powers.forEach((a, i) => powers.slice(i + 1).forEach((b) => pairs.push({ mode, sides: [a, b] })));
  // One realm alone on the map: a neighbour may come over its edge, as often as its own provinces fall out.
  if (realms.length === 1) {
    for (const land of worldBeyondGround(game).lands) {
      const name = land.sea ? undefined : land.names[0];
      if (name && !realms.includes(name))
        pairs.push({ mode, sides: [name, realms[0]!], from: { side: 0, edge: land.side } });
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
  const pairs = pairsOf(game, state);
  if (!pairs.length) return undefined;
  // Powers that fought before fight again sooner.
  const past = worldHistory(game).events.filter((event) => event.kind === "conflict");
  const weights = pairs.map(
    (pair) => 1 + 2 * past.filter((event) => pair.sides.every((side) => event.text.includes(side))).length,
  );
  let left = random() * weights.reduce((sum, weight) => sum + weight, 0);
  const pair = pairs[weights.findIndex((weight) => (left -= weight) < 0)] ?? pairs.at(-1)!;
  const towns = settlementsOf(game).filter((place) => worldHolder(game, state, pair, place.id));
  const over = towns[Math.floor(random() * towns.length)]?.name ?? pair.sides[1];
  const causes = pair.mode === "lands" ? LAND_CAUSES : STREET_CAUSES;
  const war: WorldWar = {
    id: `w${(state.wars ?? []).length + 1}`,
    ...pair,
    cause: causes[Math.floor(random() * causes.length)]!.replace("{place}", over),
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
  const theirs = towns.filter((place) => worldHolder(game, state, war, place.id) === enemy);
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
const TOLD = {
  lands: {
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
  },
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
} as const;

type State = WorldEngineState & {
  arrivals?: Array<{ placeId: string; origin: string; kind: "refugees" | "settlers"; day: number }>;
  homes?: Array<{ placeId: string }>;
};

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/** Ends the fight over the front one way, whoever decided it: a week's dice, or the party. */
export function worldFrontEnds(
  game: GameWorld,
  state: State,
  war: WorldWar,
  falls: boolean,
  day: number,
  burn = false,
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
  const say = (text: string) => state.news.push({ day, kind: "conflict", text, placeId: place.id, severe: true });
  if (!falls) {
    state.fortune[place.id] = clamp((state.fortune[place.id] ?? 50) + 4, 0, 100);
    say(words.held(attacker, place.name));
    return;
  }
  war.taken.push({ placeId: place.id, to: attacker, day, ...(burn ? { burned: true as const } : {}) });
  (state.held ??= {})[place.id] = attacker;
  if (war.mode === "streets") state.keepers[place.id] = attacker;
  state.fortune[place.id] = clamp((state.fortune[place.id] ?? 50) - 25, 0, 100);
  if (burn && !state.ruined.includes(place.id)) state.ruined.push(place.id);
  say(burn ? words.burned(attacker, place.name) : words.fell(attacker, place.name));
  if (war.mode !== "lands") return;
  const ways = worldTravelDays(game, place.id);
  const shelter = settlementsOf(game)
    .filter((each) => each.id !== place.id && !state.ruined.includes(each.id))
    .filter((each) => worldHolder(game, state, war, each.id) !== attacker && ways.has(each.id))
    .sort((a, b) => ways.get(a.id)! - ways.get(b.id)!)[0];
  if (shelter) (state.arrivals ??= []).push({ placeId: shelter.id, origin: place.name, kind: "refugees", day });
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
    text:
      ahead === undefined
        ? words.peace(war.sides[0], war.sides[1])
        : words.won(war.sides[ahead], war.sides[1 - ahead]!),
  });
}

/** How the world stands when play begins: many a world has a war coming, a few are in one. */
export function worldWarAtStart(game: GameWorld, state: WorldEngineState): void {
  if (!game.kit.change.kinds.conflict.on) return;
  const density = DENSITY[game.kit.change.pace];
  const random = worldStream(game.seed, "war", "start");
  const roll = random();
  if (roll >= 0.75 * density) return;
  const war = begin(game, state, 0, random);
  if (!war) return;
  const words = TOLD[war.mode];
  const open = roll < 0.2 * density;
  if (open) war.state = "open";
  state.news.push({
    day: 0,
    kind: "conflict",
    text: (open ? words.open : words.brewing)(war.sides[0], war.sides[1], war.cause),
    ...(open ? { severe: true as const } : {}),
  });
}

/** One week of the world's war. `partyAt`: nothing is decided where the party is. */
export function stepWar(game: GameWorld, state: State, step: number, day: number, partyAt: string | undefined): void {
  if (!game.kit.change.kinds.conflict.on) return;
  const density = DENSITY[game.kit.change.pace];
  if (!density) return;
  const random = worldStream(game.seed, "war", String(step));
  const war = (state.wars ?? []).find((each) => each.state !== "over");
  const words = TOLD[war?.mode ?? modeOf(game)];
  const say = (text: string, placeId?: string, severe = false) =>
    state.news.push({
      day,
      kind: "conflict",
      text,
      ...(placeId ? { placeId } : {}),
      ...(severe ? { severe: true as const } : {}),
    });
  if (!war) {
    const last = Math.max(0, ...(state.wars ?? []).map((each) => each.since));
    if (step - last < PEACE_WEEKS || random() >= 0.12 * density) return;
    const next = begin(game, state, step, random);
    if (next) say(words.brewing(next.sides[0], next.sides[1], next.cause));
    return;
  }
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
    state.fortune[place.id] = clamp((state.fortune[place.id] ?? 50) - 7, 0, 100);
    // An army can't lie before a town for ever, whoever is in it.
    if (weeks >= SIEGE_WEEKS) return worldFrontEnds(game, state, war, false, day);
    if (front.placeId === partyAt || weeks < (home(front.placeId) ? HOME_WEEKS : 1)) return;
    const roll = random();
    const falls = clamp(0.25 + 0.12 * weeks - 0.04 * (place.rank ?? 1) - 0.2 * front.help, 0.02, 0.9);
    const holds = clamp(0.2 + 0.05 * weeks + 0.2 * front.help, 0.02, 0.9);
    if (roll < falls) {
      const burn =
        war.mode === "lands" && (place.rank ?? 0) <= 1 && place.id !== partyAt && !home(place.id) && random() < 0.35;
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
}> {
  const war = worldWarNow(state);
  if (!war?.front || war.state !== "open") return [];
  const { placeId, by, stage } = war.front;
  return game.world.places.some((place) => place.id === placeId)
    ? [{ war: war.id, placeId, by: war.sides[by], against: war.sides[1 - by]!, stage }]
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
  if (war.state === "brewing")
    return [
      `- War is coming [${war.id}]: ${a} and ${b} are close to it over ${war.cause}. It breaks out within weeks unless something real stops it. Show it building: recruiters, hoarding, families choosing sides. If the party truly settles it, record [world: war="${war.id}" peace="yes" note="how"].`,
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
        ? ` Now: ${war.sides[front.by]} ${front.stage === "siege" ? (war.mode === "lands" ? "is besieging" : "is fighting for") : "is moving on"} ${nameOf(front.placeId)}.`
        : ""
    }`,
  ];
  const here = worldWarTown(game, state, homeId);
  if (here === "siege")
    lines.push(
      war.mode === "lands"
        ? `- The party's town is under siege: gates shut, food dear, the enemy's camp outside. Nothing here is decided without the party; let it fight, slip out, carry word, treat with either side or bear it.`
        : `- The party's town is being fought over: shutters down, streets to avoid, both sides asking whose friend you are. Nothing here is decided without the party.`,
    );
  else if (here === "threatened")
    lines.push(
      `- The enemy will be here within the week: people pack, lay in food or drill. The party may help, or be gone.`,
    );
  else if (here === "wartime")
    lines.push(
      `- This place is on one side of the war: prices are up, some of its people are away fighting, and strangers are asked where they come from.`,
    );
  lines.push(
    `- When the party does something that bears on the war (runs food into a siege, breaks a camp, carries a plan, kills a captain, fights in the line), record it: [world: war="${war.id}" side="${a}" by="1" note="what it did"], side being who gained, by "1" for a real help and "2" for what decides the fight for the town it is in. The war goes on by itself each week, and nobody in it waits for the party. Do not end the war, take a town or burn one in words alone. On roads near the fighting the party meets what a war sends down them: patrols, foragers, carts of wounded, families on foot, men who have run.`,
  );
  return lines;
}
