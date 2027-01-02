// Puts the dungeons a reply made up on the party's map (shared story-dungeons.ts): one it tells of
// (`[map: found ...]`), or one it took the party into that the world does not have (`[map: name="..."]`).
import {
  dungeonSetForPlace,
  gameWorldKitFromMetadata,
  readGameDungeonTags,
  withWorldStoryDungeons,
  worldKitArtFamily,
  worldDungeonNear,
  worldDungeonStaysInTown,
  worldHiddenHoldNamed,
  worldHoldFound,
  worldIsSite,
  worldNamesTown,
  worldPlaceByName,
  worldPlaceReach,
  worldSeenMark,
  worldStoryDungeonSpot,
  worldStoryDungeonsWith,
  worldAddedPlace,
  worldStoryTownSize,
  WORLD_DAYS_PER_CELL,
  type GameDungeonTag,
  type GameWorld,
  type WorldPoint,
  type WorldStoryDungeon,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld } from "./overworld.service.js";

const KINDS = ["cave", "dungeon", "station"] as const;

const storedDungeons = (meta: Record<string, unknown>) => {
  const kept = (meta.gameWorld as { dungeons?: unknown } | null | undefined)?.dungeons;
  return Array.isArray(kept) ? (kept as WorldStoryDungeon[]) : [];
};

/** Places a reply noted as a fact of the world that are ones to go down into by their name: told of all the same (Sonnet
 *  fantasy playtest, 2026-12-25: a carter's Gallowmere Cairn was `[world: fact="place"]` and never on the map). */
function notedDungeons(reply: string, family: string | undefined): GameDungeonTag[] {
  return [...reply.matchAll(/\[world:([^[\]]*)\]/giu)].flatMap(([, body]) => {
    const value = (key: string) => body!.match(new RegExp(`\\b${key}\\s*=\\s*"([^"]{1,80})"`, "iu"))?.[1]?.trim();
    const name = value("name");
    if (value("fact")?.toLowerCase() !== "place" || value("result") === "refused" || !name) return [];
    if (!dungeonSetForPlace({ name }, family) || worldDungeonStaysInTown(name, undefined)) return [];
    const near = value("in");
    return [{ reveal: true as const, name, found: near ? { near } : {} }];
  });
}

/** Keeps what a saved reply says of dungeons, and returns the game's stored world as it then is, or null when nothing
 *  changed. What an earlier telling of the same reply added goes with it, and so does what a deleted reply added. */
export async function keepStoryDungeons(
  db: DB,
  input: {
    chatId: string;
    messageId: string;
    reply: string;
    continues?: boolean;
    /** Where the reply left the party, when its own tag gave the place a town's size, and how long the way there took. */
    arrived?: { name: string; size: string; days: number };
  },
): Promise<Record<string, unknown> | null> {
  const chats = createChatsStorage(db);
  const chat = await chats.getById(input.chatId);
  if (!chat) return null;
  const meta = parseMeta(chat.metadata);
  if (!meta.gameWorld) return null;
  const hidden = (await loadGameWorld(db, input.chatId, meta))?.hiddenHolds ?? [];
  const said = readGameDungeonTags(input.reply).filter(
    (tag) => !tag.leave && (!tag.reveal || !!tag.found || hidden.some((hold) => same(hold.name, tag.name))),
  );
  const noted = notedDungeons(input.reply, worldKitArtFamily(gameWorldKitFromMetadata(meta) ?? undefined));
  const tags = [
    ...said,
    ...noted.filter((tag) => !said.some((other) => !tag.leave && !other.leave && same(tag.name, other.name))),
  ];
  const before = storedDungeons(meta);
  if (!tags.length && !before.length && !input.arrived) return null;

  const gone = new Set<string>();
  for (const each of before) {
    if (each.message === input.messageId) {
      // told again under the same name, it stays where it was
      const again =
        tags.some((tag) => !tag.leave && same(tag.name, each.name)) ||
        (!!input.arrived && same(input.arrived.name, each.name));
      if (!input.continues && !again) gone.add(each.id);
    } else if (each.chat === input.chatId && !(await chats.getMessage(each.message))) gone.add(each.id);
  }
  const kept = before.filter((each) => !gone.has(each.id));
  const metaKept = { ...meta, gameWorld: { ...(meta.gameWorld as object), dungeons: kept } };
  const base = await loadGameWorld(db, input.chatId, metaKept);
  if (!base) return null;

  // A town the party has come to that the world lacks (playtests, 2026-12-25: Mallow Reach, Yanbo Quay): the story went on
  // there and the screen stayed in the town before.
  const { arrived } = input;
  // An inn the story put in a town stays there, whatever size the reply back at it gives: "Brass Eel", told in Ildovar and
  // then tagged size="capital", became a capital two days away (Old-School playtest N110, 2027-01-02).
  const insideTown = async (name: string) => {
    const at = await createOverworld(db).overworldPlace(input.chatId, metaKept, base);
    return worldAddedPlace(base, at.present, name)?.within.rank !== undefined;
  };
  const hoursOff = async (size: string) => {
    const at = await createOverworld(db).overworldPlace(input.chatId, metaKept, base);
    const here = base.world.places.find((place) => place.id === (at?.here ?? base.world.startId));
    // A town under the sky is no part of a settlement underground, which was only the nearest on the map (Sonnet D&D
    // playtest, 2027-01-01: Lowmere, two hours from a watchtower, was taken for a dwarf hold).
    if (here?.hold) return 0.04;
    return !!here?.size && worldStoryTownSize(base.kit, size) === here.size ? 0.5 : 0.1;
  };
  if (
    arrived &&
    // told as large as the town the party is in and only hours off, it is likelier a part of that town (playtest, 2026-12-25:
    // "Lowside", a ward, told as a city)
    arrived.days >= (await hoursOff(arrived.size)) &&
    !tags.some((tag) => !tag.leave && same(tag.name, arrived.name)) &&
    !worldPlaceByName(base.world, arrived.name) &&
    worldNamesTown(base, arrived.name) &&
    !(await insideTown(arrived.name))
  )
    tags.push({
      reveal: true,
      name: arrived.name,
      found: { kind: "settlement", size: arrived.size, days: Math.min(4, arrived.days) },
    });

  let world: GameWorld = base;
  let dungeons = kept;
  const seen: WorldPoint[] = [];
  let reached = false;
  let stands: { id: string; at: WorldPoint } | null = null;
  const party = tags.length ? await createOverworld(db).overworldPlace(input.chatId, metaKept, base) : null;
  const partyPlace = base.world.places.find((place) => place.id === (party?.here ?? base.world.startId));
  const partyAt = party?.at ?? party?.walk?.at ?? partyPlace?.at;
  const spot = party?.at ?? party?.walk?.at;
  // (a spot walked to on the map may still be in a town's streets)
  const inWilds =
    !!spot &&
    !base.world.places.some(
      (place) =>
        place.rank !== undefined && Math.hypot(place.at.x - spot.x, place.at.y - spot.y) <= worldPlaceReach(place),
    );
  const inTown = !inWilds && (!!spot || partyPlace?.rank !== undefined);
  // Told of and gone to in one reply, the party stands before it: "The road to Cairn Hollin", then its [place:] (Sonnet
  // Old-School playtest, 2026-12-27: the card named the barrow, and the screen stayed in the town).
  const cameTo = (name: string) => same(party?.told?.name ?? "", name);
  let outside = false;
  for (const tag of tags) {
    if (tag.leave) continue;
    // One the world had hidden underground is where it always was.
    const secret = worldHiddenHoldNamed(world, tag.name);
    if (secret) {
      dungeons = worldStoryDungeonsWith(dungeons, [
        // (led to it or let in by the story, the party finds its door open)
        {
          ...worldHoldFound({ ...secret, sealed: undefined }),
          ...(base.mapId ? { map: base.mapId } : {}),
          message: input.messageId,
          chat: input.chatId,
        },
      ]);
      world = withWorldStoryDungeons(base, { gameWorld: { ...(meta.gameWorld as object), dungeons } });
      const placed = worldPlaceByName(world.world, secret.name);
      if (!placed) continue;
      seen.push(secret.at);
      if (!tag.reveal) stands = { id: placed.id, at: secret.at };
      continue;
    }
    const known = worldPlaceByName(world.world, tag.name);
    if (known) {
      if ((!tag.reveal || cameTo(tag.name)) && (known.dungeon || known.hold)) {
        stands = { id: known.id, at: known.at };
        outside ||= tag.reveal === true;
        // A place the story found, walked to in far less time than the map gives it (playtest N40, 2026-12-31: put a day off,
        // reached in 18 minutes): it moves to the spot by the party, where the walk ended.
        const minutes = Number(/\[world:[^\]]*\bminutes\s*=\s*"(\d{1,4})"/iu.exec(input.reply)?.[1] ?? NaN);
        const ours = dungeons.find((each) => same(each.name, known.name));
        const perCell = (WORLD_DAYS_PER_CELL as Record<string, number>)[world.kit.scale] ?? 1 / 4;
        if (ours && partyAt && minutes > 0 && minutes <= 180) {
          const tripMin = Math.hypot(known.at.x - partyAt.x, known.at.y - partyAt.y) * perCell * 1440;
          const near =
            tripMin > minutes * 3 ? worldStoryDungeonSpot(world, known.name, partyAt, { days: minutes / 1440 }) : null;
          if (near) {
            dungeons = worldStoryDungeonsWith(
              dungeons.filter((each) => each !== ours),
              [{ ...ours, at: near }],
            );
            world = withWorldStoryDungeons(base, { gameWorld: { ...(meta.gameWorld as object), dungeons } });
            const moved = worldPlaceByName(world.world, known.name);
            if (moved) stands = { id: moved.id, at: moved.at };
          }
        }
      }
      continue;
    }
    const said = tag.reveal ? tag.found : undefined;
    const below = KINDS.find((each) => each === (tag.reveal ? said?.kind : tag.kind));
    const size = said && !below ? worldStoryTownSize(world.kit, said.size, said.kind) : undefined;
    const kind = size ? ("settlement" as const) : below;
    // A sewer or a crypt gone into in town is the town's own, and one opened at a site is a part of that site.
    if (!tag.reveal && !inWilds && (!inTown || worldDungeonStaysInTown(tag.name, kind))) continue;
    const near = worldDungeonNear(world, said?.near);
    const from = near?.at ?? partyAt;
    const at =
      from &&
      worldStoryDungeonSpot(world, tag.name, from, {
        ...(said?.way ? { way: said.way } : {}),
        ...(said?.days ? { days: said.days } : {}),
        ...(!tag.reveal && inWilds ? { here: true } : {}),
        ...(size ? { town: true } : {}),
      });
    if (!at) continue;
    dungeons = worldStoryDungeonsWith(dungeons, [
      {
        name: tag.name,
        ...(kind ? { kind } : {}),
        ...(size ? { size } : {}),
        ...(!tag.reveal && tag.set ? { set: tag.set } : {}),
        at,
        ...(base.mapId ? { map: base.mapId } : {}),
        message: input.messageId,
        chat: input.chatId,
      },
    ]);
    world = withWorldStoryDungeons(base, { gameWorld: { ...(meta.gameWorld as object), dungeons } });
    const placed = worldPlaceByName(world.world, tag.name);
    if (!placed) continue;
    seen.push(at);
    if (size && arrived && same(tag.name, arrived.name)) reached = true;
    if (!tag.reveal || (!size && cameTo(tag.name))) {
      stands = { id: placed.id, at };
      outside ||= tag.reveal === true;
    }
  }
  if (!gone.size && dungeons === kept && !stands) return null;

  let stored: Record<string, unknown> | null = null;
  await chats.patchMetadata(input.chatId, (fresh) => {
    const { dungeons: _before, ...rest } = (fresh.gameWorld ?? {}) as Record<string, unknown>;
    stored = { ...rest, ...(dungeons.length ? { dungeons } : {}) };
    const at = fresh.gameWorldAt as { near?: unknown; place?: unknown } | null | undefined;
    const lost = typeof at?.near === "string" && gone.has(at.near);
    return {
      gameWorld: stored,
      // (come to a town, the party is where the story says, off the spot on the map it had walked to)
      ...(lost || (reached && !party?.walk) ? { gameWorldAt: null } : {}),
      // Gone into, it is where the party is on the map too.
      ...(stands && !party?.walk && party?.here !== stands.id
        ? { gameWorldAt: { ...stands.at, near: stands.id, place: party?.told?.name ?? null } }
        : {}),
      ...(stands && outside && !party?.walk && fresh.gameWorldView === "town" ? { gameWorldView: "overworld" } : {}),
      // Told of, it shows on the map, though the party has not been there.
      ...(seen.length && typeof fresh.gameSeen === "string"
        ? { gameSeen: worldSeenMark(fresh.gameSeen, world.world.width, world.world.height, seen, 1) }
        : {}),
    };
  });
  return stored;
}

const same = (one: string, other: string) => one.trim().toLowerCase() === other.trim().toLowerCase();

/** Out of a dungeon that lies in the country, the party stands on the map, not in the streets of whatever town is near
 *  (Sonnet fantasy playtest, 2026-12-25: it climbed out of a barrow into a town it had not been to). One of the town's own,
 *  a sewer or a cellar, comes out in the town. */
export function worldViewOutOf(
  world: GameWorld | null,
  name: string,
  meta: Record<string, unknown>,
): { gameWorldView?: "overworld" } {
  const place = world ? worldPlaceByName(world.world, name) : undefined;
  return meta.gameWorldView === "town" && place && (place.hold || worldIsSite(world!, place.id))
    ? { gameWorldView: "overworld" }
    : {};
}

/** The id of the map place a dungeon the Game Master names is, when it is one the story made. */
export function storyDungeonPlace(world: GameWorld | null, name: string): string | undefined {
  const place = world ? worldPlaceByName(world.world, name) : undefined;
  // (a place the maker put enemies in, no settlement: a `[map:]` tag opened the bandits' mine with rats in it, live
  // playtest, 2027-01-01)
  return place?.hold || (place?.foes && place.rank === undefined) || (place?.dungeon && worldIsSite(world!, place.id))
    ? place.id
    : undefined;
}
