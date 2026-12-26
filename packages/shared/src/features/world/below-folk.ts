// Who lives under a town (the owner, 2026-12-25: vampires "live underground often in sewers in modern settings"; an
// undercity with people in it). A big town may have one community down there: its people have names and hours, somebody
// trades and somebody lets a bed. One that hides is behind a door nobody is shown until the party finds it or is told.
// All of it comes from the world's seed, so it is there on every visit.
import { worldChildrenOf } from "./demographics.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldTownBelow, type WorldTownBelow } from "./below.js";
import type { GameWorld } from "./game-world.js";
import { dungeonAreaAt, dungeonFromGameDungeonMap, dungeonWalkable, type GameDungeonMap } from "./dungeon-map.js";
import { UNDERGROUND_STYLES } from "./underground-looks.js";
import { undergroundHomeMap, type UndergroundRoom } from "./underground-map.js";
import { worldCast, type WorldPerson } from "./people.js";
import { worldWarUnwanted } from "./war.js";
import { worldStream } from "./compile.js";

export interface WorldBelowFolk {
  /** Its people's place id: "b-" and the settlement's. */
  id: string;
  settlementId: string;
  name: string;
  /** What it is, for the Game Master. */
  words: string;
  /** Nobody up in the town talks of it, and its door is not seen until it is found. */
  hidden: boolean;
  /** The look of its map (underground-looks.ts). */
  style: string;
  /** Awake by night. */
  nocturnal: boolean;
  /** One of the brief's groups whose home it is. */
  group?: string;
  people: WorldPerson[];
}

interface FolkKind {
  names: readonly string[];
  words: string;
  hidden?: true;
  nocturnal?: true;
  styles: readonly string[];
  /** Their work, the one in charge first; the second trades, the third lets the beds. */
  roles: readonly string[];
  /** Fits a game that wants no trouble. */
  gentle?: true;
}

const FOLK: Record<string, readonly FolkKind[]> = {
  fantasy: [
    {
      names: ["Lantern Row", "Lowlight", "The Undermarket", "Candlewell"],
      styles: ["human_shanty", "human_street", "rat_market"],
      words: "poor families and traders who live rent free in old cellars and dry vaults and look after their own",
      roles: ["elder", "trader", "innkeeper", "mushroom farmer", "healer", "lamplighter", "lookout", "rat catcher"],
      gentle: true,
    },
    {
      names: ["The Blind Market", "The Quiet Fair", "Shuttermarket", "The Knot"],
      styles: ["thieves_den"],
      words: "thieves, smugglers and fences who trade where the watch does not come",
      hidden: true,
      roles: ["master of the market", "fence", "tavern keeper", "forger", "smuggler", "lookout", "poison seller"],
    },
  ],
  wuxia: [
    {
      names: ["The Beggars' Hall", "Nine Lamp Alley", "The Dry Cistern"],
      styles: ["human_street", "human_shanty"],
      words: "beggars and runaways bound by their own oath, who hear everything said in the streets above",
      roles: ["beggar elder", "pedlar", "cook", "herbalist", "messenger", "lookout", "street singer"],
      gentle: true,
    },
  ],
  modern: [
    {
      names: ["The Platform", "Lowline", "The Dry Side", "Station Nine"],
      styles: ["human_subway", "human_shanty"],
      words: "people with nowhere else to go who keep house in a closed station and share what they have",
      roles: ["organizer", "scrap dealer", "cook", "former nurse", "electrician", "lookout", "busker"],
      gentle: true,
    },
  ],
  jazz_age: [
    {
      names: ["The Coal Door", "Undertown", "The Long Cellar"],
      styles: ["thieves_den", "human_street"],
      words: "bootleggers and their families in joined-up cellars, with a bar that never closes",
      hidden: true,
      roles: ["boss", "bootlegger", "barkeep", "piano player", "driver", "lookout", "card dealer"],
    },
  ],
  wasteland: [
    {
      names: ["Lowtown", "Pipe End", "The Dry Mains", "Cistern"],
      styles: ["human_shanty", "human_subway", "human_machine"],
      words: "survivors who moved below for the shade and the clean water, and guard both",
      roles: [
        "head of the place",
        "trader",
        "cook",
        "water keeper",
        "medic",
        "gate guard",
        "mushroom farmer",
        "mechanic",
      ],
      gentle: true,
    },
  ],
  scifi: [
    {
      names: ["The Underdeck", "Ballast", "Heatsink", "The Crawl"],
      styles: ["human_machine", "human_mine"],
      words: "workers without papers who live between the pipes and keep the machines running for no thanks",
      roles: ["foreman", "parts dealer", "canteen cook", "medic", "hydroponics tender", "hacker", "lookout"],
      gentle: true,
    },
  ],
};
const HIDDEN_COURT: FolkKind = {
  names: ["The Warren", "The Low Court", "The Stacks"],
  words: "a hidden people who keep to the dark under the city and deal in what they overhear",
  hidden: true,
  nocturnal: true,
  styles: ["vampire_court", "vampire_bone", "vampire_watch"],
  roles: ["elder", "information broker", "keeper of the guest cells", "archivist", "watcher", "tunnel guard", "envoy"],
};

const DWELLS_BELOW =
  /\b(?:nosferatu|sewers?|undercity|underworld|catacombs?|tunnels?|under(?:ground| the (?:city|town|streets))|below the (?:city|town|streets)|warrens?)\b/iu;
const SUPERNATURAL = /\b(?:vampires?|kindred|nosferatu|ghouls?|world of darkness)\b/iu;

/** The group of the brief that lives under this settlement: seated there (or anywhere, for the one the game starts in). */
function groupBelow(game: GameWorld, town: { id: string; name: string }) {
  const said = game.brief.groups.filter((group) =>
    DWELLS_BELOW.test(`${group.name} ${group.kind} ${group.note ?? ""}`),
  );
  return (
    said.find((group) => group.seat?.toLowerCase() === town.name.toLowerCase()) ??
    (town.id === game.world.startId
      ? said.find(
          (group) =>
            !group.seat || !game.world.places.some((place) => place.name === group.seat && place.rank !== undefined),
        )
      : undefined)
  );
}

/** The community under a settlement, or null for a town with none. */
export function worldBelowFolk(game: GameWorld, settlementId: string | undefined): WorldBelowFolk | null {
  const below = worldTownBelow(game, settlementId);
  const town = game.world.places.find((place) => place.id === below?.settlementId);
  if (!below || !town) return null;
  const random = worldStream(game.seed, "below-folk", town.id);
  const roll = random();
  const { premise } = game.brief;
  const group = groupBelow(game, town);
  const court =
    game.kit.id === "modern_supernatural" ||
    SUPERNATURAL.test(premise) ||
    (group && SUPERNATURAL.test(`${group.name} ${group.note ?? ""}`));
  const kinds = [
    ...(court ? [HIDDEN_COURT, HIDDEN_COURT] : []),
    ...(FOLK[worldKitArtFamily(game.kit) ?? "fantasy"] ?? FOLK.fantasy!),
  ].filter((kind) => kind.gentle || !worldWarUnwanted(premise));
  if (!kinds.length || (!group && roll > (town.id === game.world.startId ? 0.75 : 0.5))) return null;
  const kind = group && court ? HIDDEN_COURT : kinds[Math.floor(random() * kinds.length)]!;
  // Two towns' communities have different names as long as there are names left.
  const order = game.world.places
    .filter((place) => place.rank !== undefined)
    .findIndex((place) => place.id === town.id);
  const free = kind.names.filter((name) => !game.world.places.some((place) => place.name === name));
  const name = (free.length ? free : kind.names)[(order + (game.seed % 7)) % (free.length || kind.names.length)]!;
  const id = `b-${town.id}`;
  // Its people are drawn as a small place's of the town above, with work of their own.
  const place = { ...town, id, name, rank: 2, tags: [...town.tags] };
  const cast = worldCast(
    { ...game, frozen: undefined, world: { ...game.world, places: [...game.world.places, place] } },
    id,
  );
  const people = kind.roles.flatMap((role, index) => {
    const drawn = cast[index];
    if (!drawn) return [];
    const { succeeds: _succeeds, group: _group, ...person } = drawn;
    return [{ ...person, role, ...(group ? { group: group.name } : {}) }];
  });
  const electric = ["modern", "scifi"].includes(worldKitArtFamily(game.kit) ?? "");
  const styles = kind.styles.filter((style) => electric || style !== "vampire_watch");
  return {
    id,
    settlementId: town.id,
    name,
    words: group?.note ? `${kind.words}; the home of ${group.name}` : kind.words,
    hidden: kind.hidden === true || group?.hidden === true,
    // (a wall of screens is no use where there is no electricity)
    style: styles[Math.floor(random() * styles.length)]!,
    nocturnal: kind.nocturnal === true,
    ...(group ? { group: group.name } : {}),
    people,
  };
}

/** The most of a community the story made up that is drawn at once. */
export const WORLD_STORY_FOLK_MAX = 30;

/** A community the story itself puts underground, `[map: ... people="31" who="..."]`: as many of its people as it says, up
 *  to WORLD_STORY_FOLK_MAX (Sonnet 1920s playtest, 2026-12-26: thirty-one people lived in a crypt nobody was drawn in). */
export function worldStoryFolk(
  game: GameWorld,
  settlementId: string,
  told: { name: string; people: number; who?: string },
): WorldBelowFolk | null {
  const town = game.world.places.find((place) => place.id === settlementId && place.rank !== undefined);
  if (!town) return null;
  const said = `${told.name} ${told.who ?? ""}`;
  const court = SUPERNATURAL.test(said) || (game.kit.id === "modern_supernatural" && !told.who);
  const kinds = FOLK[worldKitArtFamily(game.kit) ?? "fantasy"] ?? FOLK.fantasy!;
  const random = worldStream(game.seed, "story-folk", told.name.toLowerCase());
  const open = kinds.filter((kind) => !kind.hidden);
  const kind = court
    ? HIDDEN_COURT
    : (open.length ? open : kinds)[Math.floor(random() * (open.length || kinds.length))]!;
  const count = Math.min(WORLD_STORY_FOLK_MAX, told.people);
  // (its people are a place's of their own: never the town's, nor those of another such home)
  const id = `s-${Math.floor(random() * 36 ** 6).toString(36)}`;
  const place = { ...town, id, name: told.name, rank: Math.max(1, Math.ceil((count - 3) / 3)), tags: [...town.tags] };
  const people = worldCast(
    { ...game, frozen: undefined, world: { ...game.world, places: [...game.world.places, place] } },
    id,
  )
    .slice(0, count)
    .map(({ succeeds: _succeeds, group: _group, ...person }, index) => ({
      ...person,
      role: kind.roles[index] ?? person.role,
    }));
  const electric = ["modern", "scifi"].includes(worldKitArtFamily(game.kit) ?? "");
  const styles = kind.styles.filter((style) => electric || style !== "vampire_watch");
  return {
    id,
    settlementId: town.id,
    name: told.name,
    words: told.who ?? kind.words,
    hidden: false,
    style: styles[Math.floor(random() * styles.length)]!,
    nocturnal: court,
    people,
  };
}

const plain = (name: string) => name.trim().toLowerCase().replace(/^the /u, "");
/** The community a name of the story's means. */
export function worldBelowFolkNamed(
  game: GameWorld,
  settlementId: string | undefined,
  name: string,
): WorldBelowFolk | null {
  const folk = worldBelowFolk(game, settlementId);
  return folk && plain(folk.name) === plain(name) ? folk : null;
}

// ── What the party has found ──
const FOUND_MAX = 60;
export const worldBelowFound = (metadata: Record<string, unknown> | null | undefined): string[] =>
  Array.isArray(metadata?.gameBelowFound)
    ? metadata.gameBelowFound.filter((id): id is string => typeof id === "string").slice(0, FOUND_MAX)
    : [];
export const worldBelowFolkKnown = (
  metadata: Record<string, unknown> | null | undefined,
  folk: Pick<WorldBelowFolk, "id" | "hidden">,
): boolean => !folk.hidden || worldBelowFound(metadata).includes(folk.id);
export const worldBelowFoundWith = (found: readonly string[], id: string): string[] =>
  [...new Set([id, ...found])].slice(0, FOUND_MAX);

/** The Game Master's line on who lives below. */
export function worldBelowFolkLine(folk: WorldBelowFolk, below: WorldTownBelow, known: boolean): string {
  const [head, trader, host] = folk.people;
  const who = [
    head && `${head.name} is its ${head.role}`,
    trader && `${trader.name} (${trader.role}) buys and sells`,
    host && `${host.name} (${host.role}) lets a bed for the night`,
  ].filter(Boolean);
  return `${known ? "" : "HIDDEN from the player until the party finds it or earns a lead to it: never name it or say it is there before that. "}In the ${below.name} lies ${folk.name}: ${folk.words}. ${who.join(", ")}.${folk.nocturnal ? " They wake at dusk and sleep by day." : ""} When the story takes the party in, open it by exactly that name: [map: kind="dungeon" name="${folk.name}"].`;
}

// ── Its door in the tunnels ──
/** The tunnels with the way into the community in them: at the back of a chamber well away from the way in. */
export function withBelowGate(map: GameDungeonMap, folk: WorldBelowFolk | null, known: boolean): GameDungeonMap {
  if (!folk || (map.floor ?? 1) > 1 || map.site) return map;
  const cells = dungeonFromGameDungeonMap(map);
  const solid = (x: number, y: number) =>
    y < 0 || ["rock", "wall"].includes(cells.ground[y * cells.width + x] ?? "rock");
  const spots = map.rooms.flatMap((room, index) => {
    if (!index) return [];
    const back: Array<{ x: number; y: number }> = [];
    for (let x = room.x; x < room.x + room.w; x++) {
      const free = [0, 1].every((down) => cells.props[(room.y + down) * cells.width + x] === -1);
      if (free && solid(x, room.y - 1) && dungeonWalkable(cells, x, room.y) && dungeonWalkable(cells, x, room.y + 1))
        back.push({ x, y: room.y });
    }
    const at = back[Math.floor(back.length / 2)];
    return at ? [{ ...at, away: Math.hypot(at.x - map.entrance.x, at.y - map.entrance.y) }] : [];
  });
  const gate = spots.sort((a, b) => b.away - a.away || a.x - b.x)[Math.min(1, spots.length - 1)];
  if (!gate) return map;
  return withGateSeen({ ...map, gate: { x: gate.x, y: gate.y, name: folk.name, hidden: true } }, known);
}

/** The map with its door as it is drawn: one with the wall while it is hidden, open with a lamp by it once it is known. */
export function withGateSeen(map: GameDungeonMap, known: boolean): GameDungeonMap {
  if (!map.gate) return map;
  const { x, y, name } = map.gate;
  const others = (map.pieces ?? []).filter((piece) => piece.name !== "hidden_door");
  return {
    ...map,
    gate: { x, y, name, ...(known ? {} : { hidden: true as const }) },
    pieces: [...others, { name: "hidden_door", x, y: y - 1, state: known ? "open" : "shut" }],
  };
}

/** The gate of a map the party stands at, or has come near enough to for noticing it. */
export const gameDungeonAtGate = (map: GameDungeonMap): boolean =>
  !!map.gate && !map.gate.hidden && map.gate.x === map.at.x && map.gate.y === map.at.y;
export const gameDungeonNoticesGate = (map: GameDungeonMap, path: ReadonlyArray<{ x: number; y: number }>): boolean =>
  !!map.gate?.hidden &&
  path.some(
    ({ x, y }) =>
      Math.max(Math.abs(x - map.gate!.x), Math.abs(y - map.gate!.y)) <= 3 &&
      dungeonAreaAt(map, x, y) === dungeonAreaAt(map, map.gate!.x, map.gate!.y),
  );

// ── Where they live ──
const PARTS: Record<"undercity" | "warren", readonly UndergroundRoom[]> = {
  undercity: [
    { name: "The gate", use: "gate", w: [4, 5], h: [3, 4] },
    { name: "The market", use: "hall", w: [12, 15], h: [7, 9] },
    { name: "The common room", use: "inn", w: [7, 9], h: [5, 6] },
    { name: "The sleeping rows", use: "beds", w: [7, 10], h: [5, 6] },
    { name: "The meeting place", use: "head", w: [6, 8], h: [4, 5] },
    { name: "The mushroom beds", use: "farm", w: [6, 8], h: [4, 6] },
  ],
  warren: [
    { name: "The hidden door", use: "gate", w: [4, 5], h: [3, 4] },
    { name: "The long hall", use: "hall", w: [11, 14], h: [6, 8] },
    { name: "The guest cells", use: "inn", w: [6, 8], h: [4, 5] },
    { name: "The sleeping niches", use: "beds", w: [7, 9], h: [5, 6] },
    { name: "The audience room", use: "head", w: [7, 9], h: [5, 6] },
    { name: "The archive", use: "work", w: [6, 8], h: [4, 6] },
  ],
};

/** The map of a community's home, everybody at their place by the hour, the party at the way in. */
export function worldBelowFolkMap(
  folk: WorldBelowFolk,
  seed: number,
  id: string,
  told?: { name: string; people: number; who?: string },
): GameDungeonMap {
  const set = UNDERGROUND_STYLES.find((each) => each.id === folk.style)?.set;
  const WORK = ["head", "hall", "inn"] as const;
  const map = undergroundHomeMap({
    styleId: folk.style,
    name: folk.name,
    id,
    seed,
    width: 46,
    height: 34,
    rooms: PARTS[set === "warren" ? "warren" : "undercity"],
    nocturnal: folk.nocturnal,
    children: worldChildrenOf(folk.people).map(({ id, name }) => ({ id, name })),
    people: folk.people.map((person, index) => {
      const gate = /lookout|guard|watcher/u.test(person.role);
      return {
        id: person.id,
        name: person.name,
        works: gate
          ? "gate"
          : /farm|tender/u.test(person.role)
            ? "farm"
            : (WORK[index] ?? (index % 2 ? "hall" : "work")),
        ...(gate || index === 2 ? { always: true } : {}),
      };
    }),
  });
  return { ...map, lived: { settlementId: folk.settlementId, folk: folk.id, ...(told ? { told } : {}) } };
}
