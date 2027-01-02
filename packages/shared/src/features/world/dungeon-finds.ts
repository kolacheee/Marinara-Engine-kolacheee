// ──────────────────────────────────────────────
// Things to search in a laid-out dungeon (owner 2027-01-02: dungeons felt empty; searchable things first). The chests,
// desks, coffins, lockers and crates a generated floor already draws become the chests of a hand-made map
// (made-dungeon.ts): the party opens one it stands beside (POST map/use), a locked one wants its key, which lies in
// another container on the same floor, or the story's lockpick or crowbar; a trapped one springs unless found first.
// What is in each follows from the setting's loot words, the kind of thing and how deep the floor is, seeded by the
// map so a floor holds the same finds each time it is laid out; what the party took is kept between visits.
// ──────────────────────────────────────────────
import type { WorldLoot } from "../../schemas/world-kit.schema.js";
import { dungeonFromGameDungeonMap, dungeonPropWordAt, mulberry32, DUNGEON_EXIT_PROP, type GameDungeonMap } from "./dungeon-map.js";
import { worldLootPick, type WorldLootRarity } from "./loot.js";
import { gameDungeonThings, madeDungeonKey, madeDungeonState, worldMapThingShapes, WORLD_MAP_DC } from "./made-dungeon.js";
import type { z } from "zod";
import type { GameWorld } from "./game-world.js";
import { worldHistory, worldPlacePast } from "./history.js";
import type { WorldPlace } from "./compile.js";
import { worldSites, worldSiteAnchor } from "./sites.js";
import { dungeonSiteFate, dungeonSiteOrigin, type DungeonSiteOrigin } from "./dungeon-spawns.js";
import { dungeonSetForPlace } from "./dungeon-map.js";
import { worldKitArtFamily } from "./art-family.js";

type FindKind = "strong" | "grave" | "desk" | "shelf" | "crate";
type ChestWords = NonNullable<z.infer<typeof worldMapThingShapes.chests>>[number];
type DoorWords = NonNullable<z.infer<typeof worldMapThingShapes.doors>>[number];

/** What a prop is, by its words. First match wins, so a "chest of drawers" is a shelf, a "grave-goods chest" a grave. */
const KINDS: Array<[RegExp, FindKind]> = [
  [/door|column|statue|altar|cushion|bed\b|bunk|stove|hearth|fireplace|brazier|burner|lamp|torch|tripod|pipe|grate|ladder|stairs|valve|rubble|skeleton|spire|boulder|trap|wreath|bell|font|pew|organ|pulpit|radiator|column/i, "crate"],
  [/chest of drawers|wardrobe|dresser|shel(f|ves|ving)|bookcase|book ?shelves|weapon rack|cupboard|pantry|sample freezer|seed storage|\bstores\b/i, "shelf"],
  [/coffin|casket|sarcophag|bier|grave|urn\b|ossuar|crypt front|reliquar/i, "grave"],
  [/chest|strongbox|safe\b|trunk|footlocker|locker|coffer|offering box|cash box|\btill\b|cabinet/i, "strong"],
  [/desk|bureau|writing table|magistrate's table|workbench|counter|lab bench|tool cart/i, "desk"],
  [/crate|barrel|drum|basket|\bjar\b|sack|pots\b|junk|scrap|heaped|hamper|canisters|containers/i, "crate"],
];
/** Props that are scenery, never searched, matched by the first row above. */
const SCENERY = KINDS[0]![0];

const kindOf = (word: string): FindKind | null => {
  if (SCENERY.test(word) && !/chest|locker|crate|barrel|coffin|casket|sarcophag|desk|shel/i.test(word)) return null;
  for (const [pattern, kind] of KINDS.slice(1)) if (pattern.test(word)) return kind;
  return null;
};

/** Searched first, when a floor has more than it holds. */
const RANK: Record<FindKind, number> = { strong: 0, grave: 1, desk: 2, shelf: 3, crate: 4 };

/** What each kind holds: how many things, at what rarity, and coin. */
const HOLDS: Record<FindKind, { items: [number, number]; rare: number; uncommon: number; coin: [number, number] }> = {
  strong: { items: [1, 2], rare: 0.2, uncommon: 0.55, coin: [8, 30] },
  grave: { items: [1, 1], rare: 0.15, uncommon: 0.6, coin: [0, 12] },
  desk: { items: [1, 1], rare: 0.03, uncommon: 0.25, coin: [1, 8] },
  shelf: { items: [1, 2], rare: 0.02, uncommon: 0.15, coin: [0, 0] },
  crate: { items: [1, 2], rare: 0.01, uncommon: 0.1, coin: [0, 0] },
};

/** A trap in a lid, in the map's own terms. */
const trapWords = (map: GameDungeonMap, roll: number): string => {
  const scifi = map.set.startsWith("station_") || /cyber|space/.test(map.period ?? "");
  const guns = /twenties|modern|wasteland/.test(map.period ?? "") || /modern|wasteland|twenties/.test(map.site?.style ?? "");
  const list = scifi
    ? ["a shock plate wired to the lock", "a gas canister rigged to the lid"]
    : guns
      ? ["a shotgun shell rigged to the lid", "a tripwire to a jar of lye"]
      : ["a poison needle in the lock", "a blade that springs from the lid", "a puff of choking dust"];
  return list[Math.floor(roll * list.length)]!;
};

const plain = (word: string) => word.replace(/^(a|an|the)\s+/i, "").trim().slice(0, 60);
const title = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/**
 * The things to search on a generated floor, as the chests of a hand-made map, with what became of them on an earlier
 * visit. A hand-made map keeps its maker's own; a map that already has chests keeps them.
 */
export function dungeonFinds(
  map: GameDungeonMap,
  input: {
    loot: WorldLoot;
    coin?: string;
    traps?: boolean;
    items?: boolean;
    metadata?: Record<string, unknown> | null;
    /** Written finds from the world's history (dungeonLore), put in desks, shelves and graves. */
    lore?: readonly DungeonLore[];
  },
): Partial<Pick<GameDungeonMap, "chests" | "doors" | "props" | "locks">> {
  // A cave is no treasure trove unless somebody lives there (owner 2026-12-31): its hoard says so, not its props.
  if (map.hand || map.chests?.length || map.doors?.length || map.set.startsWith("cave_")) return {};
  const cells = dungeonFromGameDungeonMap(map);
  const W = cells.width;
  const depth = Math.max(0, (map.floor ?? 1) - 1) + Math.max(0, -(map.site?.levels[map.site.level]?.depth ?? 0));
  const wealth = map.site?.wealth ?? 2;
  const random = mulberry32(((map.siteSeed ?? map.seed) * 977 + (map.floor ?? 1) * 131 + (map.site?.level ?? 0) * 17) >>> 0);
  const roomAt = (x: number, y: number) => cells.rooms.findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  // Step 2 (owner 2027-01-02): a locked door that shuts off a wing, its key in a container elsewhere on the floor, or
  // picked or forced. A planned building's own locks become such doors; a carved floor locks a room with one way in.
  // (water in a sewer's channel can be waded, so it is a way through, not a wall)
  const wall = (x: number, y: number) =>
    x < 0 || y < 0 || x >= W || y >= cells.height || (cells.ground[y * W + x] !== "floor" && cells.ground[y * W + x] !== "liquid");
  // A room's one way in, when it has exactly one and that is a real doorway: a floor cell outside every room with wall on
  // both sides, so a door there stands in the wall (turned with it) and shuts the room off. Owner 2027-01-02: a door in
  // open floor faced the camera and blocked nothing.
  const doorwayOf = (room: number): number | null => {
    const r = cells.rooms[room];
    if (!r) return null;
    const inside = (x: number, y: number) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
    const ways = new Set<number>();
    for (let y = r.y - 1; y <= r.y + r.h; y++) for (let x = r.x - 1; x <= r.x + r.w; x++) {
      if (inside(x, y) || wall(x, y)) continue;   // a room's own cells, and walls, are no way in
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inside(x + dx!, y + dy!))) ways.add(y * W + x);
    }
    if (ways.size !== 1) return null;
    const cell = [...ways][0]!;
    const cx = cell % W, cy = Math.floor(cell / W);
    if (cells.props[cell] !== -1 && !map.locks?.some((lock) => lock.x === cx && lock.y === cy)) return null;
    if (roomAt(cx, cy) >= 0 || cells.ground[cell] !== "floor") return null;
    return (wall(cx - 1, cy) && wall(cx + 1, cy) && !wall(cx, cy - 1) && !wall(cx, cy + 1)) ||
      (wall(cx, cy - 1) && wall(cx, cy + 1) && !wall(cx - 1, cy) && !wall(cx + 1, cy))
      ? cell
      : null;
  };
  // A planned building's own locks become doors where the locked room has such a doorway; any other planned lock is
  // left as the plan made it.
  const spots: Array<{ x: number; y: number; room: number; keyRoom?: number; lock?: number }> = [];
  (map.locks ?? []).forEach((lock, i) => {
    const cell = doorwayOf(lock.room);
    if (cell !== null) spots.push({ x: cell % W, y: Math.floor(cell / W), room: lock.room, keyRoom: lock.key, lock: i });
  });
  if (!spots.length && !map.site && cells.rooms.length >= 4) {
    const shut: typeof spots = [];
    cells.rooms.forEach((r, room) => {
      const inside = (x: number, y: number) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
      if (r.w * r.h < 6 || inside(map.entrance.x, map.entrance.y) || (map.down && inside(map.down.x, map.down.y))) return;
      const cell = doorwayOf(room);
      if (cell !== null) shut.push({ x: cell % W, y: Math.floor(cell / W), room });
    });
    const many = 1 + (depth > 0 && random() < 0.5 ? 1 : 0);
    while (shut.length && spots.length < many) spots.push(shut.splice(Math.floor(random() * shut.length), 1)[0]!);
  }
  const shutRooms = new Set(spots.map((spot) => spot.room));
  const roomName = (room: number) => map.roomInfo?.[room]?.name ?? cells.roomNames?.[room];
  const steel = /twenties|modern|wasteland|cyberpunk|space/.test(map.period ?? "") || map.set.startsWith("station_");
  const doors: DoorWords[] = spots.map((spot, i) => {
    const name = roomName(spot.room);
    return {
      id: `d${i + 1}`,
      x: spot.x,
      y: spot.y,
      name: (name ? `door to the ${name.toLowerCase()}` : steel ? (/cyberpunk|space/.test(map.period ?? "") || map.set.startsWith("station_") ? "locked steel door" : "locked iron door") : map.set === "dungeon_sewer" ? "barred gate" : "iron-bound door").slice(0, 60),
      key: (name ? `${title(name)} key` : steel ? "Rusted door key" : "Iron key").slice(0, 80),
      dc: WORLD_MAP_DC + depth,
    };
  });
  // A planned lock that became a door: its bars give way to the door, and the plan no longer opens it by itself.
  const turned = spots.filter((spot) => spot.lock !== undefined);
  const props = turned.length ? map.props.split("") : null;
  if (props) for (const spot of turned) { const lock = map.locks![spot.lock!]!; props[lock.y * W + lock.x] = "-"; }
  const locksLeft = turned.length ? map.locks!.filter((_, i) => !turned.some((spot) => spot.lock === i)) : undefined;
  const found: Array<{ x: number; y: number; kind: FindKind; word: string; h: number }> = [];
  for (let y = 0; y < cells.height; y++)
    for (let x = 0; x < W; x++) {
      const slot = cells.props[y * W + x]!;
      if (slot < 0 || slot === DUNGEON_EXIT_PROP) continue;
      const word = dungeonPropWordAt(cells, x, y);
      const kind = word ? kindOf(word) : null;
      if (!word || !kind) continue;
      if (Math.hypot(x - map.entrance.x, y - map.entrance.y) < 4) continue;
      // reachable: an open floor cell beside it
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => cells.ground[(y + dy!) * W + x + dx!] === "floor" && cells.props[(y + dy!) * W + x + dx!] === -1)) continue;
      found.push({ x, y, kind, word, h: random() });
    }
  found.sort((a, b) => RANK[a.kind] - RANK[b.kind] + (a.h - b.h) * 2.5);
  const want = Math.min(6, 2 + Math.floor(random() * 3) + Math.min(2, depth) + (wealth === 3 ? 1 : 0));
  const picked: typeof found = [];
  for (const each of found) {
    if (picked.length >= want) break;
    if (picked.some((other) => Math.hypot(other.x - each.x, other.y - each.y) < 3)) continue;
    picked.push(each);
  }
  const rarity = (kind: FindKind, shutIn = false): WorldLootRarity => {
    const rule = HOLDS[kind], roll = random(), lift = depth * 0.04 + (wealth - 2) * 0.05 + (shutIn ? 0.12 : 0);
    return roll < rule.rare + lift * 0.5 ? (random() < 0.15 + lift ? "epic" : "rare") : roll < rule.rare + rule.uncommon + lift ? "uncommon" : "common";
  };
  const placed = new Set<string>();
  const chests: ChestWords[] = picked.map((each, i) => {
    const rule = HOLDS[each.kind];
    const n = input.items === false ? 0 : rule.items[0] + Math.floor(random() * (rule.items[1] - rule.items[0] + 1));
    const holds = new Map<string, number>();
    for (let k = 0; k < n; k++) {
      // the same thing in every box reads as a bug: a few tries for one not found on this floor yet
      const shutIn = shutRooms.has(roomAt(each.x, each.y));   // what is kept behind a locked door is worth more
      let item = worldLootPick(input.loot, rarity(each.kind, shutIn), random);
      for (let tries = 0; tries < 4 && placed.has(item); tries++) item = worldLootPick(input.loot, rarity(each.kind, shutIn), random);
      placed.add(item);
      holds.set(item, (holds.get(item) ?? 0) + 1);
    }
    const [lo, hi] = rule.coin;
    const coins = hi > 0 ? Math.round((lo + random() * (hi - lo)) * (1 + depth * 0.5) * (wealth / 2)) : 0;
    const locked = (each.kind === "strong" && random() < 0.45) || (each.kind === "desk" && random() < 0.2);
    const trapped = input.traps && each.kind === "strong" && random() < 0.2 + depth * 0.05;
    return {
      id: `c${i + 1}`,
      x: each.x,
      y: each.y,
      name: plain(each.word),
      ...(holds.size ? { holds: [...holds].map(([item, count]) => ({ item, count })) } : {}),
      ...(coins > 0 && input.coin ? { money: `${coins} ${input.coin}` } : {}),
      ...(locked ? { locked: true as const, dc: WORLD_MAP_DC - 2 + depth + (each.kind === "strong" ? 2 : 0) } : {}),
      ...(trapped ? { trap: { what: trapWords(map, random()), dc: WORLD_MAP_DC - 1 + depth } } : {}),
    };
  });
  // Half the locks have their key in another thing on the floor, one that is not itself locked.
  for (const chest of chests) {
    if (!chest.locked || random() < 0.5) continue;
    const holder = chests.filter((other) => other !== chest && !other.locked);
    const into = holder[Math.floor(random() * holder.length)];
    if (!into) continue;
    const same = chests.filter((other) => other.key && other.name === chest.name).length;
    const nth = (["second", "third", "fourth"] as const)[same - 1] ?? "other";
    chest.key = title(same ? `${nth} ${chest.name} key` : `${chest.name} key`).slice(0, 80);
    into.holds = [...(into.holds ?? []), { item: chest.key, count: 1 }];
  }
  // Each door's key in a container outside every locked room, in the room the plan names where it can be; a door with
  // none to be found is picked or forced.
  for (const [i, door] of doors.entries()) {
    const free = chests.filter((chest, n) => !shutRooms.has(roomAt(picked[n]!.x, picked[n]!.y)) && !chest.locked);
    const want = spots[i]!.keyRoom;
    const into = free.find((chest, n) => want !== undefined && roomAt(chest.x, chest.y) === want && n >= 0) ?? free[Math.floor(random() * free.length)];
    if (into) into.holds = [...(into.holds ?? []), { item: door.key!, count: 1 }];
    else delete door.key;
  }
  const things = gameDungeonThings({ chests, doors }, madeDungeonState(input.metadata, madeDungeonKey(map)));
  // Step 4 (owner 2027-01-02): what the world's history left written here, in a desk, a shelf or a grave, one each.
  // (any other container where the floor has none of those: a letter in a chest still reads)
  const all = things.chests ?? [], written = all.filter((_, n) => ["desk", "shelf", "grave"].includes(picked[n]!.kind));
  const readers = [...written, ...all.filter((chest) => !written.includes(chest))];
  (input.lore ?? []).slice(0, readers.length).forEach((lore, i) => {
    const chest = readers[i]!;
    chest.lore = { title: lore.title, text: lore.text, ...(lore.place ? { place: lore.place } : {}), ...(lore.written ? { written: true as const } : {}) };
    if (!chest.empty) chest.holds = [...chest.holds, { item: lore.title, count: 1 }].slice(0, 12);
  });
  return {
    ...(things.chests?.length ? { chests: things.chests } : {}),
    ...(things.doors?.length ? { doors: things.doors } : {}),
    ...(props ? { props: props.join(""), locks: locksLeft?.length ? locksLeft : undefined } : {}),
  };
}

/** A written find: what it is called, what it says, and the site it shows the way to. */
export interface DungeonLore {
  title: string;
  text: string;
  place?: string;
  written?: true;
}

const COMPASS = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"] as const;
/** How each kind of place came to be when its town was founded ("When settlers from X founded Y N years ago, ..."),
 *  and without a known founding. */
const FOUNDED: Record<DungeonSiteOrigin, (site: string, town: string) => string> = {
  cave: (site) => `they sheltered in ${site} through their first winter.`,
  mine: (site) => `they opened ${site} to pay for the first houses.`,
  crypt: (site) => `they buried their first dead in ${site}.`,
  ruin: (site, town) => `${site} was already old and broken. Nobody in ${town} knows who built it.`,
  sewer: (site) => `they dug ${site} under the first streets.`,
  station: (site) => `they set up ${site} to keep the place running.`,
  manor: (site) => `the richest of them built ${site}.`,
  keep: (site, town) => `they built ${site} to guard ${town}.`,
  temple: (site) => `they raised ${site} for their gods.`,
};
const BUILT: Record<DungeonSiteOrigin, (site: string, town: string) => string> = {
  cave: (site, town) => `Hunters from ${town} have long used ${site} as a shelter.`,
  mine: (site, town) => `Miners from ${town} dug ${site}.`,
  crypt: (site, town) => `The people of ${town} buried their dead in ${site}.`,
  ruin: (site, town) => `${site} was already a ruin when ${town} was founded.`,
  sewer: (site, town) => `${site} carried away the waste of ${town}.`,
  station: (site, town) => `${site} once served ${town}.`,
  manor: (site, town) => `A rich family of ${town} built ${site}.`,
  keep: (site, town) => `${site} was built to guard ${town}.`,
  temple: (site, town) => `The people of ${town} once worshipped at ${site}.`,
};
/** What became of each kind of place when its town fell on hard times. */
const HARD_TIMES: Record<DungeonSiteOrigin, string> = {
  cave: "only the desperate go there now",
  mine: "the mine has been closed",
  crypt: "nobody has tended the graves",
  ruin: "scavengers have picked it over",
  sewer: "nobody has kept it up",
  station: "it has been shut down",
  manor: "the family has sold what they could and left",
  keep: "the garrison has been sent away",
  temple: "the priests have left",
};
const FELL: Record<string, string> = {
  war: "Nobody went back after the fighting.",
  sickness: "The dead of the sickness were left inside.",
  famine: "It was left empty in the hungry years.",
  flood: "Water filled its lower halls.",
};
/** A site's story from the world itself: its maker's lore where there is some, else what kind of place it is, how it
 *  began when its town was founded, and what the town's later history did to it. */
function siteStory(game: GameWorld, history: ReturnType<typeof worldHistory>, site: WorldPlace): string {
  const told = [...(site.lore ?? []), ...(site.note ? [site.note] : [])].find((line) => line.length <= 300);
  if (told) return told;
  const set = dungeonSetForPlace(site, worldKitArtFamily(game.kit));
  const town = worldSiteAnchor(game, site);
  if (!set || !town) return "";
  const origin = dungeonSiteOrigin(set.id, site.name);
  const past = worldPlacePast(history, town);
  const founding = past.find((event) => event.kind === "founding");
  const from = founding && /by settlers from ([^,.]+)/u.exec(founding.text)?.[1];
  const lines = [
    founding
      ? `When ${from ? `settlers from ${from}` : "its first settlers"} founded ${town.name} ${ago(founding.yearsAgo)}, ${FOUNDED[origin](site.name, town.name)}`
      : BUILT[origin](site.name, town.name),
  ];
  const fate = dungeonSiteFate(history, site.name, town.id);
  const fall = fate
    ? history.events
        .filter((event) => event.severe && (event.text.toLowerCase().includes(site.name.toLowerCase()) || event.places.includes(town.id)))
        .sort((a, b) => a.yearsAgo - b.yearsAgo)[0]
    : undefined;
  const hard = past.filter((event) => event.kind !== "founding" && /hard times|declined|dwindled|poor/iu.test(event.text)).sort((a, b) => a.yearsAgo - b.yearsAgo)[0];
  const good = past.filter((event) => event.kind !== "founding" && /prospered|grew|thrived/iu.test(event.text)).sort((a, b) => a.yearsAgo - b.yearsAgo)[0];
  if (fall && fall.text.length <= 200) lines.push(`Then, ${ago(fall.yearsAgo)}, this happened: ${fall.text}`, FELL[fate!] ?? "");
  else if (hard) lines.push(`Since ${town.name} fell on hard times ${ago(hard.yearsAgo)}, ${HARD_TIMES[origin]}.`);
  else if (good) lines.push(`${town.name} has done well in recent years, and nobody there needs ${site.name} any more.`);
  else lines.push(`Few people from ${town.name} go there now.`);
  if (site.foes?.who) lines.push(`People say ${site.foes.who} live there now.`);
  return lines.filter(Boolean).join(" ");
}
const ago = (years: number) => (years === 0 ? "this year" : years === 1 ? "a year ago" : `${years} years ago`);
const compass = (dx: number, dy: number) => COMPASS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]!;
const paper = (period: string | undefined, n: number) => {
  const kinds = /cyberpunk|space/.test(period ?? "")
    ? ["Data slate", "Cracked data slate"]
    : /wasteland/.test(period ?? "")
      ? ["Water-stained notebook", "Faded letter"]
      : /twenties|modern/.test(period ?? "")
        ? ["Old newspaper clipping", "Old letter"]
        : ["Torn journal page", "Old letter"];
  return kinds[n % kinds.length]!;
};

/**
 * What a site's desks and shelves may hold of the world's history (dungeon step 4, owner 2027-01-02): at most two written
 * finds, the same for the same site every time. One tells something that happened at or near the place. The other marks
 * the way to another site the party has not found yet, which the party knows once it reads it.
 */
export function dungeonLore(
  game: GameWorld,
  placeId: string,
  discovered: readonly string[] = [],
  period?: string,
): DungeonLore[] {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place) return [];
  const random = mulberry32([...`${game.seed}:${placeId}`].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7));
  const lore: DungeonLore[] = [];
  const history = worldHistory(game);
  const story = (site: WorldPlace) => siteStory(game, history, site);
  // The page found here tells this place's own story: who built it and how it fell (the same fall that chose who holds
  // it now, dungeon-spawns.ts), or its maker's own lore.
  const here = story(place);
  if (here) lore.push({ title: paper(period, 0), text: `It tells the story of ${place.name}. ${here}`.slice(0, 400) });
  const others = worldSites(game)
    .filter((site) => site.id !== placeId && !discovered.includes(site.id))
    .map((site) => ({ site, far: Math.hypot(site.at.x - place.at.x, site.at.y - place.at.y) }))
    .filter((each) => each.far > 0 && each.far <= 30)
    .sort((a, b) => a.far - b.far);
  const shown = others[Math.floor(random() * Math.min(3, others.length))];
  if (shown) {
    const target = shown.site;
    const way = compass(target.at.x - place.at.x, target.at.y - place.at.y);
    // (owner 2027-01-02: a map page carries lore too, the marked place's own story)
    const about = story(target) || `Few people go to ${target.name} any more.`;
    const mark = `A rough map drawn on it marks ${target.name}, to the ${way} of ${place.name}. `;
    lore.push({ title: `${paper(period, 1)} with a map`, text: `${mark}${about}`.slice(0, 400), place: target.id });
  }
  return lore;
}
