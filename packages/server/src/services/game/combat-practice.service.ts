// A practice bout (fork): combat taught once, by doing it, instead of tips in every fight. It is fought in a chat of its
// own made for it, a copy of the party with nothing of the story, so the wounds, items and XP of it are never the
// game's; the copy is deleted when the bout is over, and any a closed tab left behind when the next one starts.
import {
  activeGamePartyCards,
  activeGamePartyIds,
  normalizeCharacterLookupName,
  type Combatant,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";
import { gamePlayerCardName } from "./skill-check-resolution.service.js";

/** What a practice fight reads of its game. Everything else (the world, the story, the company, the map) stays out. */
const COPIED = [
  "gamePartyCharacterIds",
  "gameNpcs",
  "gameInitialSetup",
  "gameRuleset",
  "gameInventedItems",
  "gameWorldKit",
  "gameInventory",
  "gameTacticalTurnOrder",
] as const;

export interface CombatPractice {
  chatId: string;
  anchor: string;
  style: "classic" | "tactical" | "ruleset";
  positioned: boolean;
  party: Combatant[];
  enemies: Array<Combatant & { tier?: string }>;
}

export function createCombatPractice(db: DB) {
  const chats = createChatsStorage(db);
  const practiceOf = (chat: { metadata?: unknown } | null) => {
    const of = chat && parseJsonRecord(chat.metadata).practiceOf;
    return typeof of === "string" && of ? of : null;
  };

  /** Deletes a practice copy; any other chat is left alone. */
  async function end(chatId: string): Promise<boolean> {
    if (!practiceOf(await chats.getById(chatId))) return false;
    await chats.remove(chatId);
    return true;
  }

  async function start(chatId: string, style: "classic" | "tactical", partner: string): Promise<CombatPractice | null> {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game" || practiceOf(chat)) return null;
    for (const old of await chats.listPractice()) if (practiceOf(old) === chatId) await end(old.id);
    const meta = parseJsonRecord(chat.metadata);
    const setup = parseJsonRecord(meta.gameSetupConfig);
    const ruleset = meta.gameRuleset ? resolveGameRuleset(meta, await loadRulesetRegistry()) : null;
    const combat = ruleset?.status === "ok" ? ruleset.definition.combat : undefined;
    // Everybody whole, whatever the story left them with.
    const cards = activeGamePartyCards(meta).map(({ marinaraVitals: _wounds, ...card }) => card);
    const names = cards.flatMap((card) =>
      typeof card.name === "string" && card.name.trim() ? [card.name.trim()] : [],
    );
    const player = (await gamePlayerCardName(db, chatId, meta, chat.personaId)) ?? names[0] ?? "Player";
    const companions = names.filter(
      (name) => normalizeCharacterLookupName(name) !== normalizeCharacterLookupName(player),
    );
    const unit = (id: string, name: string): Combatant => ({
      id,
      name,
      side: "player",
      hp: 40,
      maxHp: 40,
      mp: 20,
      maxMp: 20,
      attack: 9,
      defense: 5,
      speed: 8,
      level: 1,
    });

    const copy = await chats.create({
      name: "Practice bout",
      mode: "game",
      characterIds: activeGamePartyIds(meta),
      groupId: null,
      personaId: chat.personaId,
      personaCharacterId: chat.personaCharacterId,
      promptPresetId: null,
      connectionId: null,
    });
    if (!copy) return null;
    await chats.patchMetadata(copy.id, () => ({
      ...Object.fromEntries(COPIED.flatMap((key) => (meta[key] === undefined ? [] : [[key, meta[key]]]))),
      practiceOf: chatId,
      gameId: `practice-${copy.id}`,
      gameSessionStatus: "active",
      gameCharacterCards: cards,
      // Nobody asks a model anything in it, and nobody dies of it.
      gameSetupConfig: {
        ...setup,
        combatDirector: true,
        gmBossControl: false,
        gmNamedControl: false,
        cruelOpponents: false,
        permadeath: false,
        tacticalBattlefield: { size: "small" },
      },
    }));
    const anchor = await chats.createMessage({ chatId: copy.id, role: "assistant", characterId: null, content: "" });
    if (!anchor) {
      await end(copy.id);
      return null;
    }
    const party = [player, ...companions].slice(0, 4).map((name, index) => unit(`practice-${index + 1}`, name));
    const lowest = combat?.threat?.tiers[0]?.id;
    return {
      chatId: copy.id,
      anchor: anchor.id,
      style: combat ? "ruleset" : style,
      positioned: !!combat?.distance && style === "tactical",
      party,
      enemies: [
        {
          ...unit("practice-partner", partner),
          side: "enemy",
          // Enough to stand a few turns, and never quicker than whoever is learning.
          hp: 30 * party.length,
          maxHp: 30 * party.length,
          attack: 4,
          defense: 3,
          speed: 2,
          foeKind: "person",
          // Four or five rounds of everybody's blows, and little given back.
          marinara: {
            tier: "standard",
            enemySkills: [],
            statScale: { hp: 1.5 * party.length, strength: 0.35, skill: 0.4, speed: 0.4 },
          } as unknown as Combatant["marinara"],
          ...(lowest ? { tier: lowest } : {}),
        },
      ],
    };
  }

  return { start, end };
}
