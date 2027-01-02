import {
  companyContext,
  normalizeGameInventoryStacks,
  shipLineOf,
  shipsContext,
  shipMutinyFromMetadata,
  shipMutinyLine,
  shipWatchesFromMetadata,
  shipWatchesLine,
  shipNotorietyFromMetadata,
  shipNotorietyLine,
  shipContractsFromMetadata,
  shipContractsLine,
  shipCharacterLine,
  shipFactsLines,
  shipLogFromMetadata,
  shipState,
  shipNotorietyOn,
  shipsFromMetadata,
  shipsSynced,
  toldAlienWeather,
  toldSpaceWeather,
  worldAnimalCompanion,
  worldPlayerText,
} from "@marinara-engine/shared";
import { createChatsStorage } from "../storage/chats.storage.js";

/** The ships the company owns, for the Game Master (ships.ts): what they are, and what shape they are in. */
function shipsPromptLines(meta: Record<string, unknown>, kit: Parameters<typeof shipLineOf>[0]): string {
  const ships = shipsSynced(shipsFromMetadata(meta), normalizeGameInventoryStacks(meta.gameInventory), shipLineOf(kit));
  const mood = shipMutinyLine(shipMutinyFromMetadata(meta));
  const watches = meta.gameShipWatches ? [shipWatchesLine(shipWatchesFromMetadata(meta))] : [];
  const day = Math.floor((meta.gameTime as { day?: number } | undefined)?.day ?? 0);
  const name = shipNotorietyLine(
    shipNotorietyOn(shipNotorietyFromMetadata(meta), day),
    shipLineOf(kit),
    ships.some((ship) => (ship.upgrades?.hidden ?? 0) > 0),
  );
  if (name) watches.push(name);
  // the ship the company lives on, as a character (ships/character.ts)
  const home = ships.find((ship) => shipState(ship) !== "crippled") ?? ships[0];
  if (home) watches.push(shipCharacterLine(home, shipLogFromMetadata(meta)));
  const carried = shipContractsLine(shipContractsFromMetadata(meta));
  if (carried) watches.push(carried);
  watches.push(...shipFactsLines(meta));
  return ships.length ? `\n${[...shipsContext(ships), ...watches, ...(mood ? [mood] : [])].join("\n")}` : "";
}
import { currentRoomGeneration, roomHostIdentity } from "../multiplayer/generation-policy.js";
import {
  activeGamePartyIds,
  activeGamePartyCards,
  gameReservesFromMetadata,
  GAME_GM_BUILT_IN_PROMPT_TEMPLATES,
  gameStoryFromMetadata,
  gameWorldKitFromMetadata,
  gameWorldBattlefields,
  MARINARA_CLASSES,
  marinaraClass,
  marinaraGameItemPlace,
  marinaraGameUsesMrpgGear,
  marinaraItemName,
  marinaraTierForLevel,
  marinaraWornEquipment,
  normalizeAgentPromptTemplateOptions,
  readMarinaraCardProgression,
  normalizeTextForMatch,
  resolveGameSetupArtStylePrompt,
  rulesetBestiaryNamedIn,
  gameCombatStyleInPlay,
  summarizeTacticalBattlefield,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type GameActiveState,
  type GameCampaignPlan,
  type GameMap,
  type PartyArc,
  type GameNpc,
  type SessionSummary,
  type GameWorld,
  resolveGameContentBoundaries,
  resolveGameStoryStyle,
  resolveGameViolenceLevel,
  readCardFields,
  gameDmSettingsFromMetadata,
  gameBondWeek,
  gameBondOffScreenPairs,
  gameBondWeekText,
  gameMemoriesText,
  gameMemoryNameMentioned,
  gameMemoryPeopleNamed,
} from "@marinara-engine/shared";
import { formatGameTime, gameFirstTime, gameLimitClock, type GameTime } from "../game/time.service.js";
import type { DB } from "../../db/connection.js";
import {
  gameRadiationLine,
  gameShipAiOnStorm,
  gameWeatherAhead,
  gameWeatherNow,
} from "../game/world-weather.service.js";
import { GAME_TURN_EXTRA, lastGameMasterReplyExtra, readGameMemories } from "../game/game-memories.service.js";
import { buildGmSystemPrompt, gameMapPlaceLabel, type GmPromptContext } from "../game/gm-prompts.js";
import { listPartySprites } from "../game/sprite.service.js";
import { generatePerceptionHints, formatPerceptionHints, type PerceptionContext } from "../game/perception.service.js";
import { getMoraleTier, formatMoraleContext } from "../game/morale.service.js";
import { createInitialTime, gameClockMinutes } from "../game/time.service.js";
import { localModels } from "../sidecar/local-models.js";
import { isInferenceAvailable as isSidecarInferenceAvailable } from "../sidecar/sidecar-inference.service.js";
import { cardPromptText } from "../prompt/card-text.js";
import { buildPartyNpcId, isPartyNpcId } from "./game-party-utils.js";
import { loadRulesetCatalogEntries } from "../game/ruleset-catalog.service.js";
import { logger } from "../../lib/logger.js";
import { parseJsonOrNull } from "../../utils/large-json.js";

/** The bestiaries read for a turn's hint, by ruleset and package, the latest few kept. */
const turnBestiaries = new Map<string, Promise<RulesetCatalogEntriesById>>();

/**
 * The bestiary creatures some words of the story name (a player's "the Giant
 * Crocodile from the river, the real beast itself" met an "Enraged River Queen" the Game Master made
 * up). Only for a ruleset that resolves its own fights and holds a bestiary; empty on any failure.
 */
export async function gameBestiaryNamed(
  definition: RulesetDefinition | undefined,
  packageId: string | null | undefined,
  texts: ReadonlyArray<string | undefined>,
): Promise<string[]> {
  const catalogs = definition?.combat ? (definition.catalogs ?? []).filter((one) => one.holds === "creatures") : [];
  if (!definition || catalogs.length === 0 || !texts.some((text) => text?.trim())) return [];
  const key = `${packageId ?? ""}|${definition.id}@${definition.version}`;
  let read = turnBestiaries.get(key);
  if (!read) {
    read = (async () => {
      const entries: RulesetCatalogEntriesById = {};
      for (const catalog of catalogs) {
        const loaded = await loadRulesetCatalogEntries(packageId ?? null, definition, catalog);
        if (loaded.ok) entries[catalog.id] = loaded.entries;
      }
      return entries;
    })();
    turnBestiaries.set(key, read);
    while (turnBestiaries.size > 4) turnBestiaries.delete(turnBestiaries.keys().next().value!);
  }
  try {
    return rulesetBestiaryNamedIn(await read, texts).map((one) => one.label);
  } catch (error) {
    turnBestiaries.delete(key);
    logger.warn(error, "[game] Could not read the bestiary of %s", definition.id);
    return [];
  }
}

/** A prompt message's words, whether it holds a string or parts. */
function promptMessageText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => (part && typeof part === "object" && typeof part.text === "string" ? part.text : ""))
    .join(" ");
}

type PromptMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type CharactersStore = {
  getById(id: string, chatId?: string): Promise<{ data: unknown } | null>;
  getPersona(id: string, chatId?: string): Promise<any | null>;
};

type ChatsStore = {
  getById(id: string, chatId?: string): Promise<{ metadata?: unknown } | null>;
  updateMetadata(chatId: string, metadata: Record<string, unknown>): Promise<unknown>;
  listMessages?(chatId: string): Promise<Array<{ id?: string; role: string; content: unknown; extra?: unknown }>>;
};

type ChatLike = {
  personaId?: string | null;
};

export type GameGmPromptRuntime = {
  gmCtx: GmPromptContext;
  gameActiveState: string;
  sessionNumber: number;
  gameTurnNumber: number;
  gameTime: string | undefined;
  gameMap: GameMap | null;
  hasSceneModel: boolean;
};

function parseExtra(extra: unknown): Record<string, unknown> {
  if (!extra) return {};
  try {
    return typeof extra === "string" ? JSON.parse(extra) : (extra as Record<string, unknown>);
  } catch {
    return {};
  }
}

export function resolveGameGmPromptTemplate(
  chatMetadata: Record<string, unknown>,
  setupConfig?: Record<string, unknown> | null,
): string | null {
  const explicitPrompt = typeof chatMetadata.gameSystemPrompt === "string" ? chatMetadata.gameSystemPrompt.trim() : "";
  if (explicitPrompt) return explicitPrompt;

  const selectedId =
    typeof chatMetadata.gameGmPromptTemplateId === "string" && chatMetadata.gameGmPromptTemplateId.trim()
      ? chatMetadata.gameGmPromptTemplateId.trim()
      : typeof setupConfig?.gameGmPromptTemplateId === "string"
        ? setupConfig.gameGmPromptTemplateId.trim()
        : "";
  if (!selectedId) return null;

  const options = [
    ...GAME_GM_BUILT_IN_PROMPT_TEMPLATES,
    ...normalizeAgentPromptTemplateOptions(chatMetadata.gameGmPromptTemplates),
  ];
  return options.find((option) => option.id === selectedId)?.promptTemplate.trim() || null;
}

/**
 * The authored text the GM prompt resolves macros in, so decision statements in it can
 * be asked before the prompt is built (#6569): the GM prompt template, or the preset's
 * Game prompt when the chat chose none (as generation applies it), special instructions
 * and the custom GM prompt.
 */
export function gameGmPromptDecisionTexts(chatMetadata: Record<string, unknown>, presetGamePrompt: string): string[] {
  const setupConfig =
    chatMetadata.gameSetupConfig &&
    typeof chatMetadata.gameSetupConfig === "object" &&
    !Array.isArray(chatMetadata.gameSetupConfig)
      ? (chatMetadata.gameSetupConfig as Record<string, unknown>)
      : null;
  const template = resolveGameGmPromptTemplate(chatMetadata, setupConfig);
  const chosenNone =
    !(typeof chatMetadata.gameSystemPrompt === "string" && chatMetadata.gameSystemPrompt.trim()) &&
    !(typeof chatMetadata.gameGmPromptTemplateId === "string" && chatMetadata.gameGmPromptTemplateId.trim());
  return [
    (chosenNone && presetGamePrompt ? presetGamePrompt : template) ?? "",
    typeof chatMetadata.gameSpecialInstructions === "string" ? chatMetadata.gameSpecialInstructions : "",
    typeof chatMetadata.customGmPrompt === "string" ? chatMetadata.customGmPrompt : "",
  ];
}

function appendGameCardDetails(
  parts: string[],
  card: Record<string, unknown> | undefined,
  chatMetadata: Record<string, unknown>,
  animal?: string,
): void {
  if (animal)
    parts.push(
      `${/^[aeiou]/u.test(animal) ? "An" : "A"} ${animal} and nothing more: it never speaks and has no dialogue lines of its own, so narrate what it does. It fights as such an animal can, without weapons or armor.`,
    );
  if (!card) return;
  // MRPG classes: the class they fight as, which the fights and the sheet go by. A
  // class text the story gave them that says something else is kept as their role in the story.
  const progression = readMarinaraCardProgression(card.marinara);
  const mrpg = progression && marinaraClass(progression.activeClass);
  if (progression && mrpg) {
    const level = progression.classLevels?.[progression.activeClass];
    parts.push(
      `Class: ${mrpg.label} (MRPG class${level ? `, class level ${level}` : ""}; character level ${progression.level}${progression.fallen ? "; fallen" : ""})`,
    );
    const story = typeof card.class === "string" ? card.class.trim() : "";
    // An MRPG class name there (the upgrade wrote the one they started in) is no role of its own.
    if (story && !MARINARA_CLASSES.some((def) => def.label.toLowerCase() === story.toLowerCase()))
      parts.push(`Role in the story: ${story}`);
    // A class's own kit lies in no bag, so the story took the sword at her side for lost (Sonnet wuxia playtest, 2027-01-01).
    const on = marinaraWornEquipment(
      mrpg.archetype ?? progression.primary,
      marinaraTierForLevel(progression.level),
      progression.equipment,
    );
    const place = marinaraGameItemPlace(chatMetadata);
    // (nobody walks about armed there: only what they chose)
    // (the frontier wears its guns: Pixelforge Wild West test, 2027-01-01)
    const peaceful = (place.setting === "modern" || place.setting === "jazz_age") && place.kit !== "wild_west";
    const worn = [peaceful ? progression.equipment?.weapon : on.weapon, on.armor, ...(on.accessories ?? [])].flatMap(
      (id) => (id ? [marinaraItemName(id, place)] : []),
    );
    if (worn.length && !animal && marinaraGameUsesMrpgGear(chatMetadata))
      parts.push(`Wears and wields: ${worn.join(", ")} (theirs, also where no bag lists it, unless the story took it)`);
  } else if (card.class) parts.push(`Class: ${card.class}`);
  // Beasts they tamed in Classic fights (Tracker): the active one follows them; the rest are kept.
  const tamed = card.marinara as
    { companions?: Array<{ id?: unknown; name?: unknown }>; activeCompanion?: unknown } | undefined;
  const stable = (Array.isArray(tamed?.companions) ? tamed.companions : []).filter(
    (one) => typeof one?.name === "string" && one.name.trim(),
  );
  const active = stable.find((one) => one.id === tamed?.activeCompanion);
  if (active)
    parts.push(`Companion: ${String(active.name).trim()} (a beast they tamed; it follows them and helps them fight)`);
  const kept = stable.filter((one) => one !== active).map((one) => String(one.name).trim());
  if (kept.length) parts.push(`Other tamed beasts, kept back: ${kept.join(", ")}`);
  if ((card.abilities as string[])?.length) parts.push(`Abilities: ${(card.abilities as string[]).join(", ")}`);
  if ((card.strengths as string[])?.length) parts.push(`Strengths: ${(card.strengths as string[]).join(", ")}`);
  if ((card.weaknesses as string[])?.length) parts.push(`Weaknesses: ${(card.weaknesses as string[]).join(", ")}`);
  const extra = card.extra as Record<string, string> | undefined;
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      parts.push(`${key}: ${value}`);
    }
  }
}

function buildLibraryCardParts(data: any, fallbackName = "Unknown"): { name: string; parts: string[] } {
  const name = data.name || fallbackName;
  const parts = [`Name: ${name}`];
  const personality = cardPromptText(data.personality);
  const description = cardPromptText(data.description);
  const backstory = cardPromptText(data.extensions?.backstory || data.backstory);
  const appearance = cardPromptText(data.extensions?.appearance || data.appearance);
  const systemPrompt = cardPromptText(data.system_prompt);
  if (description) parts.push(`Description: ${description}`);
  if (personality) parts.push(`Personality: ${personality}`);
  if (backstory) parts.push(`Backstory: ${backstory}`);
  if (appearance) parts.push(`Appearance: ${appearance}`);
  if (systemPrompt) parts.push(`Character System Instructions: ${systemPrompt}`);
  return { name, parts };
}

export async function injectGameGmPromptRuntime(args: {
  db?: DB;
  messages: PromptMessage[];
  chatId: string;
  chat: ChatLike;
  chatMetadata: Record<string, unknown>;
  /** The game's world, as `loadGameWorld` reads it. */
  world: GameWorld | null;
  ruleset?: GmPromptContext["ruleset"];
  /** The package the ruleset came from, for its bestiary. */
  rulesetPackageId?: string | null;
  characterIds: string[];
  chars: CharactersStore;
  chats: ChatsStore;
  selectedGameStateSnapshotPromise: Promise<any | null>;
  mappedMessages: Array<{ role: string; content?: unknown }>;
  personaName: string;
  /** The reply a regeneration replaces, whose tags the bonds must not read. */
  replacingMessageId?: string | null;
  /** The reply being continued, when it is: bonds are read up to and with it. */
  continuingMessageId?: string | null;
  /** Whether the chat has a persona or a character playing the player. Absent counts as having one. */
  hasPlayerIdentity?: boolean;
  resolvePromptMacros(value: string): string;
}): Promise<GameGmPromptRuntime> {
  const setupConfig =
    args.chatMetadata.gameSetupConfig &&
    typeof args.chatMetadata.gameSetupConfig === "object" &&
    !Array.isArray(args.chatMetadata.gameSetupConfig)
      ? (args.chatMetadata.gameSetupConfig as Record<string, unknown>)
      : null;
  const gameActiveState = (args.chatMetadata.gameActiveState as string) || "exploration";
  const sessionNumber = (args.chatMetadata.gameSessionNumber as number) || 1;
  const storyArc = (args.chatMetadata.gameStoryArc as string) || null;
  const worldOverview =
    typeof args.chatMetadata.gameWorldOverview === "string" ? args.chatMetadata.gameWorldOverview : null;
  const plotTwists = Array.isArray(args.chatMetadata.gamePlotTwists)
    ? (args.chatMetadata.gamePlotTwists as string[])
    : null;
  const gameBlueprint =
    args.chatMetadata.gameBlueprint &&
    typeof args.chatMetadata.gameBlueprint === "object" &&
    !Array.isArray(args.chatMetadata.gameBlueprint)
      ? (args.chatMetadata.gameBlueprint as { campaignPlan?: GameCampaignPlan; hudWidgets?: unknown })
      : null;
  const gameMap = (args.chatMetadata.gameMap as GameMap) || null;
  const gameNpcs = Array.isArray(args.chatMetadata.gameNpcs) ? (args.chatMetadata.gameNpcs as GameNpc[]) : [];
  const sessionSummaries = Array.isArray(args.chatMetadata.gamePreviousSessionSummaries)
    ? (args.chatMetadata.gamePreviousSessionSummaries as SessionSummary[])
    : [];
  const playerNotes =
    typeof args.chatMetadata.gamePlayerNotes === "string" ? args.chatMetadata.gamePlayerNotes.trim() : undefined;

  let gmCharacterCard: string | null = null;
  const gmCharId = args.chatMetadata.gameGmCharacterId as string | null;
  if (gmCharId) {
    try {
      const gmChar = await args.chars.getById(gmCharId, args.chatId);
      if (gmChar) {
        const gmData = parseJsonOrNull(gmChar.data) as any;
        const { parts } = buildLibraryCardParts(gmData);
        gmCharacterCard = parts.join("\n");
      }
    } catch {
      /* ignore */
    }
  }

  const partyCharIds = activeGamePartyIds(args.chatMetadata, args.characterIds);
  const partyNames: string[] = [];
  const partyAnimals: string[] = [];
  const partyCards: Array<{ name: string; card: string }> = [];
  const partyIdNamePairs: Array<{ id: string; name: string }> = [];
  const gameCharCards = activeGamePartyCards(args.chatMetadata);
  const gameCardByName = new Map<string, Record<string, unknown>>();
  for (const card of gameCharCards) {
    if (card.name) gameCardByName.set(normalizeTextForMatch(card.name), card);
  }

  for (const pcId of partyCharIds) {
    if (isPartyNpcId(pcId)) continue;
    try {
      const pc = await args.chars.getById(pcId, args.chatId);
      if (pc) {
        const pcData = parseJsonOrNull(pc.data) as any;
        const { name, parts } = buildLibraryCardParts(pcData);
        partyNames.push(name);
        partyIdNamePairs.push({ id: pcId, name });
        appendGameCardDetails(parts, gameCardByName.get(normalizeTextForMatch(name)), args.chatMetadata);
        partyCards.push({ name, card: parts.join("\n") });
      }
    } catch {
      /* ignore */
    }
  }

  for (const npcId of partyCharIds) {
    if (!isPartyNpcId(npcId)) continue;
    const npc = gameNpcs.find((candidate) => buildPartyNpcId(candidate.name) === npcId);
    if (!npc) continue;
    const name = npc.name || "Unknown";
    partyNames.push(name);
    partyIdNamePairs.push({ id: npcId, name });
    const parts = [`Name: ${name}`, "Source: Tracked NPC companion, not a character-library card"];
    if (npc.description) parts.push(`Description: ${npc.description}`);
    if (npc.location) parts.push(`Last Known Location: ${npc.location}`);
    if (npc.notes?.length) parts.push(`Notes: ${npc.notes.join("; ")}`);
    const animal = worldAnimalCompanion(args.world, name);
    if (animal) partyAnimals.push(name);
    appendGameCardDetails(parts, gameCardByName.get(normalizeTextForMatch(name)), args.chatMetadata, animal);
    // What the world's maker wrote for the Game Master alone is told of a companion too (Sonnet builder playtest,
    // 2027-01-01: their want and secret were told until they joined the party).
    const made = args.world?.edits?.addedPeople?.find(
      (each) => normalizeTextForMatch(each.name) === normalizeTextForMatch(name),
    );
    if (made?.wants) parts.push(`Wants: ${made.wants}`);
    if (made?.secret) parts.push(`Secret the player must find out in play, never told outright: ${made.secret}`);
    partyCards.push({ name, card: parts.join("\n") });
  }

  let playerCard: string | null = null;
  const playerPersonaId = (args.chat.personaId || setupConfig?.personaId) as string | null | undefined;
  const roomPersona = roomHostIdentity();
  // A human Dungeon Master is no character in the story, so their persona is no player card.
  const dm = gameDmSettingsFromMetadata(args.chatMetadata);
  if ((playerPersonaId || roomPersona) && dm.mode !== "player") {
    try {
      const stored = roomPersona ? null : await args.chars.getPersona(playerPersonaId!, args.chatId);
      const persona = roomPersona ?? (stored ? readCardFields(stored.data) : null);
      if (persona) {
        const parts = [`Name: ${persona.name}`];
        const description = cardPromptText(persona.description);
        const personality = cardPromptText(persona.personality);
        const backstory = cardPromptText(persona.backstory);
        const appearance = cardPromptText(persona.appearance);
        if (description) parts.push(`Description: ${description}`);
        if (personality) parts.push(`Personality: ${personality}`);
        if (backstory) parts.push(`Backstory: ${backstory}`);
        if (appearance) parts.push(`Appearance: ${appearance}`);
        const example = cardPromptText(persona.mesExample);
        if (example) parts.push(`Example dialogue: ${example}`);
        appendGameCardDetails(parts, gameCardByName.get(normalizeTextForMatch(persona.name)), args.chatMetadata);
        playerCard = parts.join("\n");
      }
    } catch {
      /* ignore */
    }
  }

  // Who the world's maker made the player: all there is of them without a persona, their part in the story with one.
  const written = dm.mode === "player" ? "" : worldPlayerText(args.world?.edits?.player, playerCard !== null);
  if (written) playerCard = playerCard ? `${playerCard}\n${written}` : `Name: ${args.personaName}\n${written}`;

  for (const participant of currentRoomGeneration()?.participants ?? []) {
    if (participant.isHost) continue;
    const name = participant.persona.name;
    const parts = [
      `Name: ${name}`,
      "Human-controlled persona: only this participant may choose their actions or dialogue.",
      participant.persona.description,
    ];
    appendGameCardDetails(parts, gameCardByName.get(normalizeTextForMatch(name)), args.chatMetadata);
    // Never among the ones the Game Master "also plays" (told so, it
    // gave a seated guest's Guest Hero lines of their own).
    partyIdNamePairs.push({ id: participant.id, name });
    partyCards.push({ name, card: parts.join("\n") });
  }

  let weatherContext: string | undefined;
  let gameTime: string | undefined;
  try {
    const snap = await args.selectedGameStateSnapshotPromise;
    if (snap) {
      if (snap.weather)
        weatherContext = `Current weather: ${snap.weather}${snap.temperature ? `, ${snap.temperature}` : ""}`;
      // The climate the weather is read from (world-weather.service): the Game Master keeps to it.
      const note = (args.chatMetadata.gameWeather as { note?: unknown } | undefined)?.note;
      if (weatherContext && typeof note === "string" && note.trim()) {
        // a weather that may turn is told as the moment's, or the Game Master held to it against the player (space
        // recheck 2027-01-02: "clear at 20°C" three turns running while the player's ship sat in an ion storm)
        if (note.includes("not a rule"))
          weatherContext = weatherContext.replace(/^Current weather:/u, "Weather at the moment:");
        weatherContext += `\n${note.trim()}`;
      }
      if (snap.time || snap.date) gameTime = [snap.date, snap.time].filter(Boolean).join(", ");
    }
    // In a world's game the weather is read again for now: a storm kept from the last reply had run out during a rest,
    // and the Game Master, told it was still on, retold it and so kept it going (space recheck 2027-01-02).
    if (
      args.db &&
      args.chatMetadata.gameWorld &&
      (args.chatMetadata.gameWeather as { type?: unknown } | undefined)?.type
    ) {
      const location = (snap as { location?: string } | null)?.location ?? "";
      const playerSaid = promptMessageText(
        [...args.mappedMessages].reverse().find((message) => message.role === "user")?.content,
      );
      let fresh = await gameWeatherNow(args.db, args.chatId, args.chatMetadata, { location, story: playerSaid });
      // The player's own line brings a space weather the spot can have ("the ion storm has caught us"): it is there
      // before the Game Master answers, or the Game Master talked it down for turns (space recheck 2027-01-02).
      const playerLine = promptMessageText(
        [...args.mappedMessages].reverse().find((message) => message.role === "user")?.content,
      );
      // (a question, "is there an ion storm ahead?", brings nothing)
      const statements = playerLine.replace(/[^.!?\n]*\?/gu, " ");
      const asked = !statements.trim()
        ? null
        : fresh.climate?.zone === "space"
          ? toldSpaceWeather(statements)
          : fresh.climate?.exotic
            ? toldAlienWeather(statements)
            : null;
      // (also when the spot's own weather already is that kind: told, it holds its hours, recheck 2027-01-02)
      if (asked && (asked !== fresh.type || !fresh.forced)) {
        const brought = await gameWeatherNow(args.db, args.chatId, args.chatMetadata, {
          location,
          wanted: asked,
          story: playerSaid,
        });
        if (brought.type === asked) {
          fresh = brought;
          await createChatsStorage(args.db)
            .patchMetadata(args.chatId, { gameWeather: brought })
            .catch((err: unknown) =>
              logger.warn(err, "Game Master prompt: could not keep the weather for chat %s", args.chatId),
            );
        }
      }
      const note = fresh.note?.trim() ?? "";
      // a told storm ends on its own: say when, or the Game Master told one raging an hour past its end (space recheck
      // 2027-01-02)
      const clockNow = args.chatMetadata.gameTime as GameTime | undefined;
      const leftMin =
        fresh.forced && fresh.type !== "clear" && clockNow
          ? fresh.forced.until - ((clockNow.day - 1) * 1440 + clockNow.hour * 60 + clockNow.minute)
          : null;
      const ending =
        leftMin !== null && leftMin > 0 && leftMin <= 24 * 60
          ? ` It ends by itself in about ${leftMin < 90 ? `${Math.max(5, Math.round(leftMin / 5) * 5)} minutes` : `${Math.round(leftMin / 60)} hours`}: if the story passes that time, it is over, so tell it dying away.`
          : "";
      const sick = gameRadiationLine(args.chatMetadata);
      weatherContext = `${note.includes("not a rule") ? "Weather at the moment" : "Current weather"}: ${fresh.type.replace(/_/g, " ")}, ${fresh.temperature}°C.${ending}${gameShipAiOnStorm(args.chatMetadata, fresh)}${note ? `\n${note}` : ""}${sick ? `\n${sick}` : ""}`;
    }
    // The game's own clock, which every turn moves, wins over the tracker's words for the time.
    const vnClock = args.chatMetadata.gameTime as GameTime | undefined;
    if (gameClockMinutes(vnClock) !== undefined)
      gameTime = [snap?.date, formatGameTime({ ...createInitialTime(), ...vnClock! })].filter(Boolean).join(", ");
  } catch {
    /* ignore */
  }
  // A world's game runs on its own clock: a walk about town moves it, and the last reply's row still said 8:42 at 10:00
  // (Sonnet fantasy playtest, 2026-12-24).
  const clock = args.chatMetadata.gameWorld ? (args.chatMetadata.gameTime as GameTime | null | undefined) : null;
  if (clock) gameTime = formatGameTime(clock);
  // (and before the first reply, the hour its maker had it begin at: the opening was told without one)
  const world = args.chatMetadata.gameWorld;
  if (!clock && gameLimitClock(null, world) !== undefined) gameTime = formatGameTime(gameFirstTime(world));
  // Before any weather is kept (the opening), the season and climate alone: the story opened in "thin spring sunlight"
  // on a summer's day (Sonnet cyberpunk playtest, 2026-12-24).
  if (args.db && !weatherContext && args.chatMetadata.gameWorld) {
    try {
      weatherContext = (await gameWeatherNow(args.db, args.chatId, args.chatMetadata)).note;
    } catch (err) {
      logger.warn(err, "Game Master prompt: could not read the season for chat %s", args.chatId);
    }
  }

  if (args.db && args.world && args.chatMetadata.gameWorld) {
    try {
      const ahead = await gameWeatherAhead(
        args.db,
        args.chatId,
        args.chatMetadata,
        args.world,
        promptMessageText([...args.mappedMessages].reverse().find((message) => message.role === "user")?.content),
        (await args.selectedGameStateSnapshotPromise)?.location ?? "",
      );
      if (ahead) weatherContext = [weatherContext, ahead].filter(Boolean).join("\n");
    } catch (err) {
      logger.warn(err, "Game Master prompt: could not read the weather ahead for chat %s", args.chatId);
    }
  }

  const sceneConnectionId = (setupConfig?.sceneConnectionId as string) || null;
  const sidecarCfg = localModels.chat.getConfig();
  const sidecarHandlesScene = sidecarCfg.useForGameScene && (await isSidecarInferenceAvailable());
  const hasSceneModel = !!sceneConnectionId || sidecarHandlesScene;
  const gameTurnNumber = args.mappedMessages.filter((message) => message.role === "user").length + 1;

  const resolvedCombatStyle = gameCombatStyleInPlay(args.chatMetadata, args.ruleset);

  const lastMapPos = args.chatMetadata.lastMapPosition as string | { x: number; y: number } | undefined;
  const currentMapPos = gameMap?.partyPosition;
  const playerMoved = !lastMapPos || !currentMapPos || JSON.stringify(lastMapPos) !== JSON.stringify(currentMapPos);
  if (currentMapPos && JSON.stringify(lastMapPos) !== JSON.stringify(currentMapPos)) {
    args.chatMetadata.lastMapPosition = currentMapPos;
    const freshChat = await args.chats.getById(args.chatId);
    const freshMeta = freshChat ? parseExtra(freshChat.metadata) : args.chatMetadata;
    await args.chats.updateMetadata(args.chatId, { ...freshMeta, lastMapPosition: currentMapPos });
  }

  // The last Game Master reply before this turn keeps where the party stood and the week it was told in
  // (GAME_TURN_EXTRA), so a failed try or a regeneration tells the same arrival and the same week again.
  const storedMessages = (await args.chats.listMessages?.(args.chatId)) ?? [];
  const turnBoundary = { replacingMessageId: args.replacingMessageId, continuingMessageId: args.continuingMessageId };
  const lastTurn = lastGameMasterReplyExtra(storedMessages, turnBoundary);
  const lastTold = lastTurn?.[GAME_TURN_EXTRA] as { mapAt?: unknown; mapId?: unknown; bondWeek?: unknown } | undefined;

  // One place for the party: its map's, or the tracker's when the game has no map. Only a move since the last turn
  // is an arrival; the first turn starts wherever the game does.
  const mapPlace = gameMap ? gameMapPlaceLabel(gameMap) : null;
  const movedSinceLastTurn =
    lastTold?.mapAt !== undefined
      ? !!currentMapPos &&
        (JSON.stringify(lastTold.mapAt) !== JSON.stringify(currentMapPos) ||
          // (a reply saved before the map id was kept compares the position only)
          (typeof lastTold.mapId === "string" && lastTold.mapId !== gameMap?.id))
      : !!lastMapPos && playerMoved;
  let gameWhere: GmPromptContext["gameWhere"];
  try {
    const place = mapPlace ?? (await args.selectedGameStateSnapshotPromise)?.location?.trim();
    if (place) gameWhere = { place, justArrived: !!mapPlace && movedSinceLastTurn && gameTurnNumber > 1 };
  } catch {
    /* non-fatal */
  }

  let perceptionHintsBlock: string | undefined;
  try {
    const latestSnapshot = await args.selectedGameStateSnapshotPromise;
    const parsedPlayerStats = latestSnapshot?.playerStats ? parseJsonOrNull(latestSnapshot.playerStats) : null;
    const playerStats =
      parsedPlayerStats && typeof parsedPlayerStats === "object" && !Array.isArray(parsedPlayerStats)
        ? (parsedPlayerStats as Record<string, any>)
        : null;
    if (playerStats) {
      const parsedPresentCharacters = latestSnapshot?.presentCharacters
        ? parseJsonOrNull(latestSnapshot.presentCharacters)
        : null;
      const presentNpcs = Array.isArray(parsedPresentCharacters)
        ? parsedPresentCharacters
            .map((character: { name?: string }) => character.name)
            .filter((name): name is string => typeof name === "string" && name.length > 0)
        : [];
      const perceptionContext: PerceptionContext = {
        perceptionMod: playerStats.skills?.Perception ?? playerStats.skills?.perception ?? 0,
        wisdomScore: playerStats.attributes?.wis ?? 10,
        gameState: gameActiveState,
        location: latestSnapshot?.location ?? null,
        weather: latestSnapshot?.weather ?? null,
        timeOfDay: latestSnapshot?.time ?? null,
        presentNpcNames: presentNpcs,
        // The setting's own scenes, so its places read as the kind of place they are.
        scenes: gameWorldBattlefields(args.chatMetadata)?.scenes,
      };
      const hints = generatePerceptionHints(perceptionContext);
      if (hints.length > 0) {
        perceptionHintsBlock = formatPerceptionHints(hints);
      }
    }
  } catch {
    /* non-fatal */
  }

  const promptWorld = args.world;
  const gmCtx: GmPromptContext = {
    gameActiveState: gameActiveState as GameActiveState,
    ruleset: args.ruleset,
    worldOverview,
    storyArc,
    plotTwists,
    partyArcs: Array.isArray(args.chatMetadata.gamePartyArcs) ? (args.chatMetadata.gamePartyArcs as PartyArc[]) : null,
    ...(dm.mode !== "ai" || dm.story ? { dm } : {}),
    map: gameMap,
    npcs: gameNpcs,
    sessionSummaries,
    sessionNumber,
    partyNames,
    partyAnimals,
    partyCards,
    playerName: args.personaName,
    playerCard,
    // With a human DM there is no player character, whatever persona is set: checks name the party member.
    // A game with a card for "Player" has one without a persona too (Sonnet builder playtest, 2027-01-01: with a
    // companion along, the Game Master was told that the player had no character of their own).
    playerIsParty:
      !playerCard &&
      (dm.mode === "player" || (args.hasPlayerIdentity === false && !gameCardByName.has("player"))) &&
      partyNames.length > 0,
    gmCharacterCard,
    difficulty: (setupConfig?.difficulty as string) || "normal",
    combatStyle: resolvedCombatStyle,
    tacticalBattlefieldContext:
      gameActiveState === "combat" && resolvedCombatStyle === "tactical"
        ? summarizeTacticalBattlefield(args.chatMetadata.gameTacticalCombatSnapshot)
        : undefined,
    // A game with a setting kit is never "fantasy" by default.
    genre: (setupConfig?.genre as string) || gameWorldKitFromMetadata(args.chatMetadata)?.label || "fantasy",
    setting: (setupConfig?.setting as string) || "original",
    tone: (setupConfig?.tone as string) || "balanced",
    rating: (setupConfig?.rating as "sfw" | "nsfw") || "sfw",
    ratingGuidelines: typeof setupConfig?.ratingGuidelines === "string" ? setupConfig.ratingGuidelines : null,
    storyStyle: resolveGameStoryStyle(setupConfig),
    violence: resolveGameViolenceLevel(setupConfig),
    contentBoundaries: resolveGameContentBoundaries(setupConfig),
    enableQuickTimeEvents: setupConfig?.enableQuickTimeEvents !== false,
    campaignPlan: gameBlueprint?.campaignPlan ?? null,
    canGenerateBackgrounds:
      !!args.chatMetadata.enableSpriteGeneration &&
      args.chatMetadata.gameImageAutoGenerationEnabled !== false &&
      args.chatMetadata.gameStoryboardViewerDisplayMode !== "background" &&
      !!args.chatMetadata.gameImageConnectionId,
    artStylePrompt: resolveGameSetupArtStylePrompt(setupConfig) || undefined,
    gameTime,
    ...(gameWhere ? { gameWhere } : {}),
    weatherContext,
    playerNotes,
    hudWidgets: Array.isArray(args.chatMetadata.gameWidgetState)
      ? (args.chatMetadata.gameWidgetState as any[])
      : Array.isArray(gameBlueprint?.hudWidgets)
        ? (gameBlueprint.hudWidgets as any[])
        : undefined,
    hasSceneModel,
    playerMoved,
    turnNumber: gameTurnNumber,
    perceptionHints: perceptionHintsBlock,
    bestiaryNamed: await gameBestiaryNamed(args.ruleset, args.rulesetPackageId, [
      promptMessageText([...args.mappedMessages].reverse().find((message) => message.role === "user")?.content),
    ]),
    // The companions' bonds themselves reach the Game Master in <companions> (storyNotesForGm); here only their week
    // together between scenes, told once.
    bondsContext: await (async () => {
      // Once a new week has begun on the game's clock, the companions' own week together: told until a reply told in
      // that week is saved (the reply keeps the week, GAME_TURN_EXTRA).
      const day = (args.chatMetadata.gameTime as { day?: unknown } | undefined)?.day;
      const week = typeof day === "number" && Number.isFinite(day) ? gameBondWeek(day) : 0;
      // A new session starts with no marked reply: it goes by the week the last session told (gameBondToldWeek).
      const carriedWeek = args.chatMetadata.gameBondToldWeek;
      const toldWeek =
        typeof lastTold?.bondWeek === "number"
          ? lastTold.bondWeek
          : typeof carriedWeek === "number"
            ? carriedWeek
            : week;
      const weekText =
        // (a continuation goes on with the reply it continues; a new week waits for the next turn)
        week > toldWeek && partyNames.length >= 2 && !args.continuingMessageId
          ? gameBondWeekText(gameBondOffScreenPairs(partyNames, week))
          : "";
      return weekText || undefined;
    })(),
    memoriesContext: await (async () => {
      // What the people in the scene remember: the party, whoever the tracker has present, and anyone with memories
      // whom the latest turns name.
      const book = readGameMemories(args.chatMetadata, storedMessages, turnBoundary);
      const people = Object.values(book);
      if (!people.length) return undefined;
      const present: string[] = [];
      try {
        const snap = await args.selectedGameStateSnapshotPromise;
        const listed = snap?.presentCharacters ? parseJsonOrNull(snap.presentCharacters) : null;
        if (Array.isArray(listed))
          for (const entry of listed as Array<{ name?: unknown }>)
            if (typeof entry?.name === "string") present.push(entry.name);
      } catch {
        /* non-fatal */
      }
      const recent = args.mappedMessages
        .slice(-3)
        .map((message) => (typeof message.content === "string" ? message.content : ""))
        .join("\n");
      const named = people
        .filter((person) => gameMemoryNameMentioned(person.name, recent))
        .map((person) => person.name);
      const inScene = gameMemoryPeopleNamed(book, [...partyNames, ...present, ...named]).slice(0, 8);
      return (
        gameMemoriesText(
          inScene,
          args.hasPlayerIdentity === false || !args.personaName ? undefined : args.personaName,
        ) || undefined
      );
    })(),
    moraleContext: (() => {
      const morale = (args.chatMetadata.gameMorale as number) ?? 50;
      const tier = getMoraleTier(morale);
      return formatMoraleContext({ value: morale, tier });
    })(),
    characterSprites: await listPartySprites(partyIdNamePairs),
    language: (setupConfig?.language as string) || undefined,
    gameSystemPrompt: resolveGameGmPromptTemplate(args.chatMetadata, setupConfig),
    gameSpecialInstructions:
      typeof args.chatMetadata.gameSpecialInstructions === "string"
        ? args.chatMetadata.gameSpecialInstructions.trim()
        : null,
    worldKit: gameWorldKitFromMetadata(args.chatMetadata),
    world: promptWorld,
    story: gameStoryFromMetadata(args.chatMetadata, promptWorld),
  };

  const reserves = gameReservesFromMetadata(args.chatMetadata);
  const reserveLine = reserves.length
    ? `\nReserves: ${reserves.map(({ name, post }) => `${name} at ${post.kind === "camp" ? "the party's camp" : (promptWorld?.world.places.find((place) => place.id === post.placeId)?.name ?? post.placeId)}`).join("; ")}. They do not fight, earn party XP or count toward the active party; show them only at their post or through a message.\n`
    : "";
  const builtGmPrompt =
    buildGmSystemPrompt(gmCtx) +
    reserveLine +
    "\n" +
    companyContext(args.chatMetadata, (id) => promptWorld?.world.places.find((p) => p.id === id)?.name).join("\n") +
    shipsPromptLines(args.chatMetadata, gameWorldKitFromMetadata(args.chatMetadata));
  const customGmPrompt =
    typeof args.chatMetadata.customGmPrompt === "string" ? args.chatMetadata.customGmPrompt.trim() : "";
  let fullGmPrompt = customGmPrompt ? `${builtGmPrompt}\n\n${customGmPrompt}` : builtGmPrompt;
  fullGmPrompt = args.resolvePromptMacros(fullGmPrompt);

  const sysIdx = args.messages.findIndex((message) => message.role === "system");
  if (sysIdx >= 0) {
    args.messages[sysIdx] = { role: "system", content: fullGmPrompt };
  } else {
    args.messages.unshift({ role: "system", content: fullGmPrompt });
  }

  return {
    gmCtx,
    gameActiveState,
    sessionNumber,
    gameTurnNumber,
    gameTime,
    gameMap,
    hasSceneModel,
  };
}
