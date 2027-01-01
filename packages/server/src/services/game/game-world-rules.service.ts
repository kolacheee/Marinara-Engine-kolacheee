// A ruleset's world rules (shared world/world-rules.ts) in a game: what the hours do to the party's sheets as the clock
// passes, the sun on those it harms, going out to feed, and what the Game Master and the page are told of the secret and
// of a town's hidden court.
import {
  RULESET_SECRET_MAX,
  WORLD_CLOCK_TURNS_MAX,
  WORLD_HOMES_PENDING_MAX,
  WORLD_SHELTERED_TRIP,
  normalizeCharacterLookupName,
  rulesetRestTooSoon,
  rulesetSheetDead,
  readRulesetLive,
  readRulesetSheetEnvelope,
  worldClimateAt,
  worldCourt,
  worldCourtAsTold,
  worldDaylightMinutes,
  worldFeedingState,
  worldHomesPendingFromMetadata,
  worldHoursPassed,
  worldPeopleOf,
  worldRuleFor,
  worldRulesText,
  worldSecretLevel,
  worldSecretStage,
  worldSunAt,
  worldSunUp,
  worldSettlementOf,
  type GameNpc,
  type GameWorld,
  type RulesetDefinition,
  type RulesetSheetOp,
  rulesetNights,
  type RulesetWorld,
  type WorldActsPending,
  type WorldPresent,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { resolveVisibleGameStateAnchor } from "../../routes/generate/generate-route-utils.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGameStateStorage, parseStoredRulesetLive } from "../storage/game-state.storage.js";
import { rollDieSecurely } from "./dice-rng.js";
import { parseMeta, updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import { changeGameRulesetSheets } from "./game-item-use.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { storyNightMends } from "./story-shift.js";
import { gameFightOn, gameRosterPlace } from "./game-roster-place.js";
import { loadGameWorld } from "./game-world.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";
import { loadGameRulesetSheetContext } from "./ruleset-sheet-turn.service.js";
import { resolveChatSkillCheck, SkillCheckUntrainedError } from "./skill-check-resolution.service.js";
import { addMinutes, createInitialTime, formatGameTime, gameClockMinutes, type GameTime } from "./time.service.js";

/** The world rules of the ruleset a game is on, or null. */
export async function gameWorldRules(
  meta: Record<string, unknown>,
): Promise<{ rules: RulesetWorld; definition: RulesetDefinition } | null> {
  if (meta.gameRuleset == null) return null;
  const resolved = resolveGameRuleset(meta, await loadRulesetRegistry());
  return resolved.status === "ok" && resolved.definition.world
    ? { rules: resolved.definition.world, definition: resolved.definition }
    : null;
}

/**
 * The rests a reply let pass without writing them down, as sheet commands: a night slept, whole days gone by, or eight
 * hours and more told after a lost fight. (Sonnet D&D playtest, 2026-12-27: two days in a cellar after a defeat, and
 * both prisoners began the next three fights with 1 hit point.) Empty when the reply rests somebody itself.
 */
export function rulesetNightToldTags(
  definition: RulesetDefinition,
  cards: ReadonlyArray<{ name: string; build: { fields: unknown } }>,
  content: string,
  asked = "",
): string {
  if (/\[sheet:[^\]]*\bop\s*=\s*"?rest\b/iu.test(content)) return "";
  const lost = /^OUTCOME: DEFEAT\b/mu.test(asked);
  const hours = [...content.matchAll(/\[world:[^\]]*\bhours\s*=\s*"?(\d+(?:\.\d+)?)/giu)].reduce(
    (sum, [, count]) => sum + Number(count),
    0,
  );
  if (!storyNightMends(content) && !(lost && hours >= 8)) return "";
  const nights = rulesetNights(definition);
  return cards
    .flatMap((card) => {
      const night = nights.find((each) => worldRuleFor(each.who, card.build.fields as Record<string, unknown>));
      return night ? [`[sheet: who="${card.name}" op="rest" rest="${night.rest}"]`] : [];
    })
    .join(" ");
}

/** Whether the sun harms the one the player plays: a night's rest is then a day's, and they are up at dusk. */
export async function gameLivesByNight(meta: Record<string, unknown>): Promise<boolean> {
  const found = await gameWorldRules(meta);
  const who = found?.rules.daylight?.who;
  if (!found || !who) return false;
  const [card] = (Array.isArray(meta.gameCharacterCards) ? meta.gameCharacterCards : []) as Array<{
    rulesetSheet?: unknown;
  }>;
  const build = readRulesetSheetEnvelope(found.definition, card?.rulesetSheet)?.build;
  return !!build && worldRuleFor(who, build.fields as Record<string, unknown>);
}

/** The hour a game of theirs opens: a night, where what was told reads as a day. (A "Monday evening" opened at 15:00, in
 *  the sunlight.) */
export const nightOpening = (time: GameTime, byNight: boolean): GameTime =>
  byNight && time.hour >= 5 && time.hour < 20 ? { ...time, hour: 21, minute: 0 } : time;

/** The minute of the day the sun sets where the party is, on a day of the game. */
export async function gameSunset(db: DB, chatId: string, meta: Record<string, unknown>, day: number): Promise<number> {
  const world = await loadGameWorld(db, chatId, meta);
  const place = world ? await gameRosterPlace(db, chatId, meta) : null;
  return sunWhere(world, place?.worldPlaceId)(day).set;
}

/** When the sun is up where the party is. */
function sunWhere(world: GameWorld | null, placeId: string | undefined) {
  const place =
    world?.world.places.find((each) => each.id === placeId) ??
    world?.world.places.find((each) => each.id === world.world.startId);
  const climate = world && place ? worldClimateAt(world, place.at.y * world.world.width + place.at.x) : null;
  return (day: number) => (climate ? worldSunAt(climate, day) : { rise: 360, set: 1080 });
}

const patchPending = (current: Record<string, unknown>, lines: readonly string[], notable = false) => {
  const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
  const fresh = lines.filter((line) => !pending.lines.includes(line));
  if (!fresh.length) return {};
  return {
    gameActsPending: {
      lines: [...pending.lines, ...fresh].slice(-60),
      ...(pending.notable || notable ? { notable: true } : {}),
    },
  };
};

/** The state a feeder's pool puts them in, set as the pool stands. */
const lowState =
  (feeding: RulesetWorld["feeding"]) =>
  (live: { pools: ReadonlyArray<{ key: string; value: number }> }): RulesetSheetOp[] => {
    const pool = feeding?.low && live.pools.find((each) => each.key === feeding.pool);
    return feeding?.low && pool
      ? [{ op: "state", state: feeding.low.state, value: worldFeedingState(feeding.low, pool.value) }]
      : [];
  };

/**
 * The hours that passed since the sheets last heard of them. `outside`: minutes of the stretch just gone that the
 * party was under the open sky, for those the sun harms. Logged, never thrown: the clock moved either way.
 */
export async function passGameWorldRules(db: DB, chatId: string): Promise<void> {
  try {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return;
    const meta = parseMeta(chat.metadata);
    const found = await gameWorldRules(meta);
    if (!found || !(found.rules.clock || found.rules.feeding?.low)) return;
    const now = gameClockMinutes(meta.gameTime);
    if (now === undefined) return;
    const kept = (meta.gameWorldRulesClock as number | undefined) ?? undefined;
    if (kept === now) return;
    await chats.patchMetadata(chatId, () => ({ gameWorldRulesClock: now }));
    const { rules } = found;
    const world = await loadGameWorld(db, chatId, meta);
    const place = world ? await gameRosterPlace(db, chatId, meta) : null;
    // A clock set back (a loaded save, a retold reply) plays nothing; it is counted from where it stands now.
    const passed =
      kept !== undefined && now > kept ? worldHoursPassed(kept, now, sunWhere(world, place?.worldPlaceId)) : [];
    const lines: string[] = [];
    const done = await changeGameRulesetSheets(db, chatId, (card) => {
      const fields = card.build.fields as Record<string, unknown>;
      const turns = (rules.clock ?? []).flatMap((turn) =>
        worldRuleFor(turn.who, fields)
          ? Array.from(
              { length: Math.min(WORLD_CLOCK_TURNS_MAX, passed.filter((hour) => hour.at === turn.at).length) },
              () => turn,
            )
          : [],
      );
      if (turns.length)
        lines.push(
          `${card.name}: ${[...new Set(turns)]
            .map((turn) => {
              const times = turns.filter((each) => each === turn).length;
              return `${turn.label ?? turn.rest}${times > 1 ? ` (${times} times)` : ""}`;
            })
            .join(", ")}`,
        );
      return [
        ...turns.map((turn) => () => [{ op: "rest", rest: turn.rest } satisfies RulesetSheetOp]),
        ...(rules.feeding && worldRuleFor(rules.feeding.who, fields) ? [lowState(rules.feeding)] : []),
      ];
    });
    if (done?.length && lines.length) await chats.patchMetadata(chatId, (fresh) => patchPending(fresh, lines));
  } catch (error) {
    logger.warn(error, "[game/world-rules] The hours that passed in chat %s were not played", chatId);
  }
}

/** What the ruleset gives back as a new session begins (`world.clock`, `at: "session"`): on the sheets carried over, and
 *  told with the next reply. (Fate playtest N66, 2026-12-31: a second session began with the first one's spent points.) */
export async function gameSessionBegun(db: DB, chatId: string): Promise<void> {
  const chats = createChatsStorage(db);
  const found = await gameWorldRules(parseMeta((await chats.getById(chatId))?.metadata));
  const turns = (found?.rules.clock ?? []).filter((turn) => turn.at === "session");
  if (!turns.length) return;
  const lines: string[] = [];
  const done = await changeGameRulesetSheets(db, chatId, (card) => {
    const own = turns.filter((turn) => worldRuleFor(turn.who, card.build.fields as Record<string, unknown>));
    if (own.length)
      lines.push(`${card.name}: ${own.map((turn) => turn.label ?? turn.rest).join(", ")} (on the sheet already)`);
    return own.map((turn) => ({ op: "rest", rest: turn.rest }) satisfies RulesetSheetOp);
  });
  if (done?.length && lines.length) await chats.patchMetadata(chatId, (fresh) => patchPending(fresh, lines));
}

/** What a night is that comes too soon after the last one, said behind a name. */
export const NIGHT_TOO_SOON = "too soon after the last night's rest, nothing came back";

/** The hours until a night's rest gives anybody of the party anything again, for one that would begin then; 0 when it
 *  does somebody some good. (Sonnet Old-School playtest, 2027-01-01: three gold paid for rooms, and nothing came back.) */
export async function gameNightTooSoon(db: DB, chatId: string, began: number): Promise<number> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return 0;
  const nights = rulesetNights(context.definition);
  const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
  const row = await createGameStateStorage(db).getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  const live = parseStoredRulesetLive(row?.rulesetLive) ?? {};
  const away = new Set((context.away ?? []).map(normalizeCharacterLookupName));
  const hours = context.cards.flatMap((card) => {
    const key = normalizeCharacterLookupName(card.name);
    const night = nights.find((each) => worldRuleFor(each.who, card.build.fields as Record<string, unknown>));
    if (away.has(key) || !night || rulesetSheetDead(context.definition, card.build, live[key])) return [];
    if (!rulesetRestTooSoon(context.definition, live[key], night.rest, began)) return [0];
    const every = context.definition.rests.find((rest) => rest.id === night.rest)!.every!;
    return [Math.ceil((every * 60 - (began - live[key]!.rested![night.rest]!.at!)) / 60)];
  });
  return hours.length ? Math.min(...hours) : 0;
}

/** A night the party slept: the ruleset's own rest for it, on every sheet it is meant for. What it did, for the player.
 *  (Sonnet Call of Cthulhu playtest, 2026-12-26: a companion hurt in a fight woke up exactly as hurt.) */
export async function gameNightSlept(db: DB, chatId: string, began?: number): Promise<string[]> {
  const chats = createChatsStorage(db);
  const meta = parseMeta((await chats.getById(chatId))?.metadata);
  const resolved = meta.gameRuleset == null ? null : resolveGameRuleset(meta, await loadRulesetRegistry());
  const nights = resolved?.status === "ok" ? rulesetNights(resolved.definition) : [];
  if (!nights.length) return [];
  const slept = new Map<string, string>();
  const soon: string[] = [];
  const done = await changeGameRulesetSheets(
    db,
    chatId,
    (card) => {
      const night = nights.find((each) => worldRuleFor(each.who, card.build.fields as Record<string, unknown>));
      if (!night) return [];
      slept.set(card.name, `${card.name}: ${night.label ?? night.rest} (on the sheet already)`);
      return [{ op: "rest", rest: night.rest }];
    },
    began === undefined
      ? undefined
      : {
          began,
          tooSoon: (name) => {
            slept.set(name, `${name}: ${NIGHT_TOO_SOON}`);
            soon.push(slept.get(name)!);
          },
        },
  );
  if (!done?.length && !soon.length) return [];
  await chats.patchMetadata(chatId, (fresh) => patchPending(fresh, [...slept.values()]));
  return [...(done ?? []).map((one) => `${one.name}: ${one.now}`), ...soon];
}

/** The sun on those it harms, for a stretch just walked under the open sky that ends now. A long journey is made by
 *  night, with shelter found by day. What it did, in words for the player. */
export async function gameUnderTheSun(db: DB, chatId: string, minutes: number): Promise<string[]> {
  if (!(minutes > 0) || minutes >= WORLD_SHELTERED_TRIP) return [];
  const chats = createChatsStorage(db);
  const meta = parseMeta((await chats.getById(chatId))?.metadata);
  const found = await gameWorldRules(meta);
  const now = gameClockMinutes(meta.gameTime);
  if (!found?.rules.daylight || now === undefined) return [];
  const { daylight } = found.rules;
  const world = await loadGameWorld(db, chatId, meta);
  const place = world ? await gameRosterPlace(db, chatId, meta) : null;
  const lit = worldDaylightMinutes(now - minutes, now, sunWhere(world, place?.worldPlaceId));
  const times = Math.floor(lit / daylight.every) || (lit > 0 ? 1 : 0);
  if (!times) return [];
  const { harm } = daylight;
  const burned: string[] = [];
  await changeGameRulesetSheets(db, chatId, (card, live) => {
    if (!worldRuleFor(daylight.who, card.build.fields as Record<string, unknown>)) return [];
    // It wears them down to their last and no further: how they end is the story's to tell.
    const room =
      harm.pool !== undefined
        ? (live.pools.find((pool) => pool.key === harm.pool)?.value ?? 0) - 1
        : (() => {
            const track = live.tracks.find((one) => one.id === harm.track);
            return track ? track.max - track.value - 1 : 0;
          })();
    const amount = Math.min(harm.amount * times, room);
    if (amount <= 0) return [];
    burned.push(`${card.name} was out in the daylight: ${daylight.label.toLowerCase()} did ${amount} harm`);
    return harm.pool !== undefined
      ? [{ op: "damage", pool: harm.pool, amount }]
      : [{ op: "damage", track: harm.track!, kind: harm.kind!, amount }];
  });
  if (burned.length) await chats.patchMetadata(chatId, (fresh) => patchPending(fresh, burned, true));
  return burned;
}

/** What the setting itself says, in one piece: the premise, its groups and its past. */
function courtWords(world: GameWorld, meta: Record<string, unknown>): string {
  const { premise, groups, events } = world.brief;
  const said: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === "string") said.push(value);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  };
  walk([premise, groups, events, meta.gameWorldOverview]);
  return said.join(". ");
}

/** A town's court with those in its offices whom the story has put there. */
export function gameWorldCourt(
  world: GameWorld,
  townId: string,
  rules: NonNullable<RulesetWorld["court"]>,
  meta: Record<string, unknown>,
  present?: WorldPresent,
) {
  const court = worldCourt(world, townId, rules);
  const people = Array.isArray(meta.gameNpcs) ? (meta.gameNpcs as GameNpc[]) : [];
  return court
    ? worldCourtAsTold(court, {
        offices: present?.offices?.[townId],
        // Somebody the world drew for a town of its own is no member of a court out of sight.
        people: people.filter((one) => typeof one?.name === "string" && !one.worldId),
        houses: rules.houses,
        ...(worldSettlementOf(world, world.world.startId)?.id === townId ? { words: courtWords(world, meta) } : {}),
      })
    : null;
}

/** What the rules know of where the party is. */
async function hereNow(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  rules: RulesetWorld,
  present?: WorldPresent,
) {
  const world = await loadGameWorld(db, chatId, meta);
  const { presentOf } = await import("./game-company.service.js");
  const now = world ? (present ?? (await presentOf(db, chatId, meta, world))?.present) : undefined;
  const place = await gameRosterPlace(db, chatId, meta);
  const town = world && place.worldPlaceId ? worldSettlementOf(world, place.worldPlaceId) : undefined;
  const minute = gameClockMinutes(meta.gameTime) ?? 0;
  return {
    world,
    settled: place.settlement && !!town,
    day: now?.day ?? Math.floor(minute / 1440),
    minute,
    sunOn: sunWhere(world, place.worldPlaceId),
    ...(town ? { town: { id: town.id, name: town.name }, breaches: now?.breaches?.[town.id] ?? [] } : {}),
    court: world && town && rules.court ? gameWorldCourt(world, town.id, rules.court, meta, now) : null,
    ...(town && now?.courts?.[town.id] ? { standing: now.courts[town.id] } : {}),
    boons: now?.boons ?? [],
  };
}

/** What the Game Master is told of them this turn. */
export async function gameWorldRulesPrompt(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  present?: WorldPresent,
): Promise<string> {
  const found = await gameWorldRules(meta);
  if (!found) return "";
  return worldRulesText(found.rules, await hereNow(db, chatId, meta, found.rules, present));
}

/** How full the pool that feeding fills is, for each sheet of the party that has any need of it. */
async function feeders(db: DB, chatId: string, feeding: NonNullable<RulesetWorld["feeding"]>) {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return [];
  const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
  const row = await createGameStateStorage(db).getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  const lives = parseStoredRulesetLive(row?.rulesetLive) ?? {};
  return context.cards
    .filter((card) => worldRuleFor(feeding.who, card.build.fields as Record<string, unknown>))
    .map((card) => {
      const live = readRulesetLive(
        context.definition,
        card.build,
        lives[normalizeCharacterLookupName(card.name)],
        card.items,
      );
      const pool = live.pools.find((each) => each.key === feeding.pool);
      return { name: card.name, value: pool?.value ?? 0, max: pool?.max ?? 0 };
    });
}

const refused = (reason: string) => new GameRouteRefusal(409, { error: reason, reason });

export function createGameWorldRules(db: DB) {
  const chats = createChatsStorage(db);
  return {
    /** What the page shows: the sun, the secret, the court as far as the party knows it, and ways to feed. */
    async view(chatId: string) {
      const chat = await chats.getById(chatId);
      if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
      const meta = parseMeta(chat.metadata);
      const found = await gameWorldRules(meta);
      if (!found) return { rules: null };
      const { rules, definition } = found;
      const here = await hereNow(db, chatId, meta, rules);
      const sun = here.sunOn(Math.floor(here.minute / 1440));
      const up = worldSunUp(here.minute, here.sunOn);
      const level = rules.secret ? worldSecretLevel(here.breaches, rules.secret.fades, here.day) : 0;
      const people = here.world && here.town ? worldPeopleOf(here.world, here.town.id) : 0;
      const fed = rules.feeding ? await feeders(db, chatId, rules.feeding) : [];
      const known = !rules.court?.hidden || !!here.standing;
      return {
        rules: {
          ...(rules.daylight ? { sun: { label: rules.daylight.label, up, rise: sun.rise, set: sun.set } } : {}),
          ...(rules.secret && here.town
            ? {
                secret: {
                  label: rules.secret.label,
                  town: here.town.name,
                  level,
                  most: RULESET_SECRET_MAX,
                  stage: worldSecretStage(rules.secret, level)?.label ?? null,
                },
              }
            : {}),
          ...(rules.court && here.court && known
            ? { court: { ...here.court, label: rules.court.label, standing: here.standing?.split(" ")[0] ?? null } }
            : {}),
          boons: here.boons,
          ...(rules.feeding
            ? {
                feeding: {
                  label: rules.feeding.label,
                  minutes: rules.feeding.minutes,
                  night: !!rules.feeding.night,
                  /** What it fills, and who has any need of it with how full they are. */
                  fills:
                    definition.sheet.live.pools.find((pool) => pool.id === rules.feeding!.pool)?.label ??
                    rules.feeding.pool,
                  for: fed,
                  open: !rules.feeding.night || !up,
                  ways: rules.feeding.ways
                    .filter((way) => (way.wild ? !here.settled : here.settled && people >= (way.people ?? 0)))
                    .map((way) => ({
                      id: way.id,
                      label: way.label,
                      skill: [way.skill, ...(way.or ?? [])]
                        .map((id) => definition.sheet.skills.find((skill) => skill.id === id)?.label ?? id)
                        .join(" / "),
                      ...(way.text ? { text: way.text } : {}),
                    })),
                },
              }
            : {}),
        },
      };
    },

    /** Somebody of the party goes out to feed: the Engine rolls it, the clock moves, and the next reply tells of it. */
    async feed(chatId: string, body: { way: string; who?: string }) {
      const chat = await chats.getById(chatId);
      if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
      const meta = parseMeta(chat.metadata);
      const found = await gameWorldRules(meta);
      const feeding = found?.rules.feeding;
      const way = feeding?.ways.find((each) => each.id === body.way);
      if (!found || !feeding || !way) return refused("noWay");
      if (await gameFightOn(db, chatId, meta)) return refused("fighting");
      // The hours the story told since the sheets last heard come first: the sunset before the hunt.
      await passGameWorldRules(db, chatId);
      const here = await hereNow(db, chatId, meta, found.rules);
      if (feeding.night && worldSunUp(here.minute, here.sunOn)) return refused("daylight");
      if (feeding.night && worldSunUp(here.minute + feeding.minutes, here.sunOn)) return refused("nearDawn");
      const people = here.world && here.town ? worldPeopleOf(here.world, here.town.id) : 0;
      if (way.wild ? here.settled : !here.settled || people < (way.people ?? 0)) return refused("notHere");
      // Nobody spends two hours of the night on what they have no room for (Sonnet V20 playtest, 2026-12-26).
      const asked = body.who?.toLowerCase();
      const eater = (await feeders(db, chatId, feeding)).find((one) => !asked || one.name.toLowerCase() === asked);
      if (eater && eater.max > 0 && eater.value >= eater.max) return refused("full");
      // The way's own skill, or the first of the others their sheet lets them try.
      let check: Awaited<ReturnType<typeof resolveChatSkillCheck>> | null = null;
      for (const skill of [way.skill, ...(way.or ?? [])]) {
        try {
          check = await resolveChatSkillCheck(db, chatId, {
            skill,
            dc: way.dc ?? 1,
            ...(way.threshold !== undefined ? { threshold: way.threshold } : {}),
            ...(body.who ? { who: body.who } : {}),
          });
          break;
        } catch (error) {
          if (!(error instanceof SkillCheckUntrainedError)) throw error;
        }
      }
      if (!check) return refused("untrained");
      const dice = way.gain.dice;
      const gained = check.success
        ? way.gain.flat +
          Array.from({ length: dice?.count ?? 0 }, () => rollDieSecurely(dice!.sides)).reduce(
            (sum, one) => sum + one,
            0,
          )
        : 0;
      let who = "";
      let filled = 0;
      let full = false;
      await changeGameRulesetSheets(db, chatId, (card, live, context) => {
        const wanted = (body.who ?? context.playerName ?? context.cards[0]?.name ?? "").toLowerCase();
        if (card.name.toLowerCase() !== wanted) return [];
        if (!worldRuleFor(feeding.who, card.build.fields as Record<string, unknown>)) return [];
        who = card.name;
        const pool = live.pools.find((each) => each.key === feeding.pool);
        const room = pool ? pool.max - pool.value : 0;
        full = room <= 0;
        filled = Math.min(gained, Math.max(0, room));
        return [
          ...(filled > 0 ? [{ op: "restore", pool: feeding.pool, amount: filled } satisfies RulesetSheetOp] : []),
          lowState(feeding),
        ].map((step) => (typeof step === "function" ? step : () => [step]));
      });
      if (!who) return refused("notTheirs");
      const label = found.definition.sheet.live.pools.find((pool) => pool.id === feeding.pool)?.label ?? feeding.pool;
      const where = here.town ? ` in ${here.town.name}` : "";
      const line = check.success
        ? `${who} went out: ${way.label.toLowerCase()}${where}. ${full ? "Needed nothing" : `${label} +${filled}`}`
        : `${who} went out: ${way.label.toLowerCase()}${where}. It went wrong${check.criticalFailure ? " badly" : ""}: ${label} +0`;
      // Seen at it: the ruleset's secret takes the harm, worse when it went badly wrong.
      const shows =
        check.success || !found.rules.secret || !here.town ? 0 : way.shows + (check.criticalFailure ? 1 : 0);
      const breach =
        shows > 0
          ? `[world: breach="${shows >= 4 ? "grave" : shows >= 2 ? "open" : "small"}" place="${here.town!.name}" note="${who} was seen: ${way.label
              .toLowerCase()
              .replace(/["[\]]/g, "")}" result="ok"]`
          : null;
      let time: GameTime | undefined;
      await chats.patchMetadata(chatId, (fresh) => {
        time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), feeding.minutes);
        const pending = worldHomesPendingFromMetadata(fresh);
        return {
          gameTime: time,
          ...patchPending(fresh, [line], !check.success),
          ...(breach && pending.length < WORLD_HOMES_PENDING_MAX ? { gameHomesPending: [...pending, breach] } : {}),
        };
      });
      if (time)
        await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
      const { passGameInventoryTime } = await import("./game-inventory.service.js");
      await passGameInventoryTime(db, chatId, feeding.minutes);
      const row = await createGameStateStorage(db).getLatest(chatId);
      return {
        ...(time ? { formatted: formatGameTime(time) } : {}),
        // the sheets as they stand now, for a page that shows them
        rulesetLive: parseStoredRulesetLive(row?.rulesetLive) ?? {},
        success: check.success,
        line,
        gained: filled,
        shown: shows > 0,
        check,
      };
    },
  };
}
export type GameWorldRulesView = Exclude<
  Awaited<ReturnType<ReturnType<typeof createGameWorldRules>["view"]>>,
  GameRouteRefusal
>;
