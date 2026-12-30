// Choose Your Action by Marinara's own rules (MRPG): a game with no ruleset whose party fights by Classic classes. The
// party off its cards as Turn-Based makes it, the foes off the bestiary (the land's, the room's, or the story's read by
// the game's model), and what the fight earned onto the cards, the bags and the game once it ends.
import {
  CYA_MARINARA_PROVIDER,
  CYA_PLACE_OPENINGS,
  activeGamePartyCards,
  assignCombatTactics,
  companySplitFightCards,
  createCyaMarinaraFight,
  cyaMarinaraProvider,
  cyaMarinaraResult,
  cyaSummary,
  gameBondBook,
  gameBondsAfterReplies,
  gameBondsJoint,
  gameBondsLived,
  gameInventoryCoinWorth,
  marinaraBestiaryMenu,
  marinaraEnemyFamily,
  marinaraFoeXp,
  marinaraGameBestiarySetting,
  marinaraGameItemPlace,
  marinaraLearnAffinities,
  marinaraPlaysCya,
  marinaraPriceInCoin,
  marinaraRecallAffinities,
  normalizeCharacterLookupName,
  normalizeGameDifficulty,
  readMarinaraCardProgression,
  setCyaMarinaraExplain,
  type Combatant,
  type CyaMarinaraProfile,
  type CyaOpening,
  type CyaState,
  type MarinaraBestiarySetting,
  type MarinaraEncounterFoe,
  type MarinaraFighter,
  type MarinaraFoeBrief,
  type GameInventoryStack,
  toldAbsent,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import type { ChatMessage } from "../llm/base-provider.js";
import { roomAwayCharacters } from "../multiplayer/fight-players.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { cyaLandOpenings } from "./cya-cast.service.js";
import { cyaCastKept, CyaRefused, cyaStoryBefore, type CyaGame, type CyaRules } from "./cya-rules.js";
import {
  dungeonFightAsTold,
  dungeonHeldHere,
  keepFoughtDungeonSite,
  dungeonSiteReplies,
  gameDay,
  toldFightPromptText,
} from "./dungeon-spawns.service.js";
import { gameNoncombatants } from "./experience-companions.service.js";
import { applyGameInventoryChangeHeld } from "./game-inventory.service.js";
import { addGameLoot, planMarinaraVictoryLoot } from "./game-loot.service.js";
import {
  gameHomeGatherCoins,
  gameHomeMoney,
  gameHomePay,
  gameHomePayers,
  gameHomePlayerName,
} from "./game-homes.service.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { marinaraCardClassicByName } from "./marinara-card-classic.service.js";
import { marinaraPickReasons } from "./marinara-director.service.js";
import { marinaraFightEnd, marinaraFightStart } from "./marinara-fight-start.service.js";
import { regionFightMenu, regionFightPlan, regionSpawnGame } from "./region-spawns.service.js";
import { latestStoryFight, storyFightPromptText } from "./story-fight.service.js";
import { buildPartyNpcId } from "../generation/game-party-utils.js";

// The AI reasons log stays on for every fight (playtesting rule): each pick the Engine makes for a fighter, written out.
setCyaMarinaraExplain((state, unitId, ranking) => {
  const fighters = (state.data?.marinara as { fighters?: MarinaraFighter[] } | undefined)?.fighters;
  if (!fighters) return;
  const text = marinaraPickReasons({ fighters } as never, unitId, ranking);
  if (text) logger.debug("[game/cya:marinara:reasoning] %s R%d %s", state.id, state.round, text);
});

const nameKey = (name: unknown) => normalizeCharacterLookupName(String(name ?? ""));
const FOES_MAX = 6;
const TIERS = ["minion", "standard", "elite", "boss"] as const;

/** What a fight on these rules keeps beside the provider's own notes, for its end. */
interface MarinaraCyaKept {
  seed: string;
  dungeonFight?: { key: string; area: number } | null;
  walkId?: string;
}

// The model's part: who the party fights out of the bestiary, and what of the place there is to use.

const said = z.string().trim().min(1).max(80);
const castSchema = z.object({
  foes: z
    .array(
      z.object({
        family: z.string(),
        tier: z.enum(TIERS).optional().catch(undefined),
        name: said.optional().catch(undefined),
        listens: z.boolean().optional().catch(undefined),
      }),
    )
    .min(1),
  scene: z.string().trim().max(400).optional().catch(undefined),
  openings: z
    .array(z.object({ label: said, kind: z.string().optional(), hidden: z.boolean().optional() }))
    .max(6)
    .optional()
    .catch(undefined),
});

export interface MarinaraCyaCast {
  briefs: MarinaraFoeBrief[];
  listens: string[];
  scene?: string;
  openings: CyaOpening[];
}

type MenuEntry = ReturnType<typeof marinaraBestiaryMenu>[number];

export function marinaraCyaCastPrompt(
  menu: readonly MenuEntry[],
  story: ReadonlyArray<{ role: string; content: string }>,
  party: readonly string[],
  /** Foes already settled (the land's meeting, the room's holders): only the place is asked for. */
  settled: readonly string[],
  note?: string,
): ChatMessage[] {
  const kinds = menu.map(
    (one) => `- ${one.familyId}: ${one.name} (${one.kind}, ${one.tiers.join("/")}) ${one.summary}`,
  );
  return [
    {
      role: "system",
      content: [
        "You set up a fight for a role-playing game. Read the story and answer with one JSON object and nothing else.",
        ...(settled.length
          ? [`Its foes are settled: ${settled.join(", ")}. Leave "foes" as [{"family":"settled"}].`]
          : [
              `"foes": who the party fights, one entry each, at most ${FOES_MAX}: {"family": an id from the list below, "tier": one of that family's tiers, "name": what the story calls them, "listens": true only for one the story makes willing to talk or deal before they are beaten}. Take exactly those the story says are there, and the family that fits what each one is; a minion is weak, a standard foe a match for one of the party, an elite a hard one, a boss the fight's head.`,
              `Families:\n${kinds.join("\n")}`,
            ]),
        `"scene": where it happens, in one sentence.`,
        `"openings": up to four things of the place that could be used in the fight: {"label": two to five words, "kind": one of ${CYA_PLACE_OPENINGS.join(", ")}, "hidden": true if nobody has noticed it yet}. Only what the story has or what must be there.`,
        ...(note ? [note] : []),
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `The party: ${party.join(", ")}.`,
        "The story so far, the latest last:",
        ...story.map((one) => `${one.role === "user" ? "PLAYER" : "GAME MASTER"}: ${one.content.slice(-3500)}`),
      ].join("\n\n"),
    },
  ];
}

/** Reads the model's answer against the bestiary menu: a family the setting lacks fights by its tier alone. */
export function readMarinaraCyaCast(
  answer: unknown,
  menu: readonly MenuEntry[],
  settled: boolean,
): MarinaraCyaCast | null {
  const read = castSchema.safeParse(answer);
  if (!read.success) return settled ? { briefs: [], listens: [], openings: [] } : null;
  const plain = (words: string) =>
    words
      .toLowerCase()
      .replace(/[^a-z0-9]+/gu, " ")
      .trim();
  const listens: string[] = [];
  const briefs = settled
    ? []
    : read.data.foes.slice(0, FOES_MAX).map((foe, at): MarinaraFoeBrief => {
        const entry = menu.find((one) => one.familyId === foe.family || plain(one.name) === plain(foe.family));
        const tier = foe.tier && (!entry || entry.tiers.includes(foe.tier)) ? foe.tier : undefined;
        const id = `foe${at + 1}`;
        if (foe.listens) listens.push(id);
        return {
          id,
          name: foe.name ?? entry?.name ?? foe.family,
          ...(tier === "boss" ? { boss: true } : {}),
          marinara: entry
            ? { family: { familyId: entry.familyId, ...(tier ? { tier } : {}) } }
            : { ...(tier ? { tier } : {}) },
        };
      });
  if (!settled && !briefs.length) return null;
  // Two of one name are told apart: "Bandit", "Bandit 2".
  const called = new Map<string, number>();
  for (const brief of briefs) {
    const count = (called.get(nameKey(brief.name)) ?? 0) + 1;
    called.set(nameKey(brief.name), count);
    if (count > 1) brief.name = `${brief.name} ${count}`;
  }
  return {
    briefs,
    listens,
    ...(read.data.scene ? { scene: read.data.scene } : {}),
    openings: (read.data.openings ?? []).slice(0, 4).map((one, at) => ({
      id: `place${at + 1}`,
      kind: (CYA_PLACE_OPENINGS as readonly string[]).includes(one.kind ?? "") ? one.kind! : "place",
      label: one.label,
      ...(one.hidden ? { hidden: true } : {}),
    })),
  };
}

// Coin and food: what the party carries into a fight, and what it hands over.

const RATION =
  /\b(rations?|hard-?tack|jerky|bread|buns?|biscuits?|ration (bar|pack)s?|energy bars?|dried meat|meat)\b/iu;
const rationStacks = (stacks: readonly GameInventoryStack[]) => stacks.filter((stack) => RATION.test(stack.name));

async function purseOf(db: DB, chatId: string, meta: Record<string, unknown>, stacks: readonly GameInventoryStack[]) {
  const money = await gameHomeMoney(db, chatId).catch(() => null);
  if (!money) return { money: null, marks: 0 };
  const worth = gameHomePayers(stacks).reduce(
    (sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, money.family),
    0,
  );
  // A bribe is priced in marks (cya-marinara numbers.ts); the purse is the place's own coins.
  const mark = Math.max(1, marinaraPriceInCoin(1, marinaraGameItemPlace(meta)));
  return { money, marks: Math.floor(worth / mark), mark };
}

/** Where the land or the room settles the foes, or the story has a fight of its own. */
async function settledFoes(game: CyaGame, setting: MarinaraBestiarySetting) {
  const { db, chatId, meta, messages } = game;
  const story = await latestStoryFight(db, chatId, meta);
  const held = dungeonHeldHere({
    meta,
    setup: meta.gameSetupConfig as Record<string, unknown> | undefined,
    world: await loadGameWorld(db, chatId, meta),
    replies: await dungeonSiteReplies(db, chatId, meta),
  });
  const holders = held?.foes.length ? held : null;
  const dungeonFight = holders && !(story && holders.placed) ? holders.fight : null;
  // The story may have begun it with others than those who hold the room: won, the room is clear all the same.
  const page = messages.find((one) => one.id === game.anchor)?.content;
  const told = story ? null : dungeonFightAsTold(holders, page);
  if (holders && !story && !told)
    return { story, held, dungeonFight, placeFoes: holders.foes, menu: [] as MenuEntry[] };
  const replies = messages.filter((one) => one.role === "assistant").map((one) => one.content);
  const spawns = regionSpawnGame(await loadGameWorld(db, chatId, meta), meta, replies);
  const plan = spawns ? regionFightPlan(spawns, messages, meta.gameRegionWalkFought) : null;
  if (plan?.met && !story && !holders)
    return {
      story,
      held,
      dungeonFight,
      placeFoes: plan.met.foes,
      walkId: plan.walkId ?? undefined,
      look: plan.met.look as string,
      menu: [] as MenuEntry[],
    };
  const levels = activeGamePartyCards(meta).flatMap((card) => {
    const progression = readMarinaraCardProgression((card as { marinara?: unknown }).marinara);
    return progression && !progression.fallen ? [progression.level] : [];
  });
  const level = levels.length ? levels.reduce((sum, one) => sum + one, 0) / levels.length : 1;
  const menu = spawns && plan ? regionFightMenu(spawns, plan) : marinaraBestiaryMenu(setting, level);
  const note = told && (told.length || holders) ? toldFightPromptText(told) : undefined;
  return {
    story,
    held,
    dungeonFight,
    note,
    placeFoes: null,
    menu: menu.length ? menu : marinaraBestiaryMenu(setting, level),
  };
}

/** The party as Turn-Based takes it into a fight: the active cards, and the player where no card is theirs yet. */
async function partyOf(game: CyaGame) {
  const { db, chatId, meta } = game;
  const away = roomAwayCharacters(meta);
  const sitting = await gameNoncombatants(db, chatId, meta);
  const cards = activeGamePartyCards(meta).filter(
    (card): card is Record<string, unknown> & { name: string } =>
      typeof card.name === "string" &&
      !!card.name.trim() &&
      !away.has(nameKey(card.name)) &&
      !sitting.has(buildPartyNpcId(card.name)),
  );
  const player = await gameHomePlayerName(db, chatId);
  const absent = toldAbsent(game.messages.find((one) => one.id === game.anchor)?.content);
  const members = cards
    .map((card, at) => ({ id: `party${at + 1}`, name: card.name }))
    .filter((one) => nameKey(one.name) === nameKey(player ?? "") || !absent(one.name));
  if (player && !cards.some((card) => nameKey(card.name) === nameKey(player)))
    members.unshift({ id: "persona:player", name: player });
  return { members, player };
}

export const cyaMarinaraRules: CyaRules = {
  id: CYA_MARINARA_PROVIDER,
  plays: (game) => !game.definition && marinaraPlaysCya(game.meta),

  async begin(game) {
    const { db, chatId, meta } = game;
    const setup = (meta.gameSetupConfig ?? {}) as Record<string, unknown>;
    const setting = marinaraGameBestiarySetting(meta);
    if (!setting) throw new CyaRefused("This game's setting has no bestiary, so the fight could not start.");
    const { members, player } = await partyOf(game);
    if (!members.length) throw new CyaRefused("Nobody in the party can fight.");
    const settled = await settledFoes(game, setting);
    let cast = cyaCastKept<MarinaraCyaCast>(game);
    if (cast) logger.debug("[game/cya:marinara] chatId=%s: the fight begins again with the same foes", chatId);
    else if (settled.placeFoes && settled.look)
      cast = { briefs: [], listens: [], openings: cyaLandOpenings(settled.look) };
    else {
      const settledNames = (settled.placeFoes ?? []).map(
        (foe) => marinaraEnemyFamily(foe.familyId)?.id ?? foe.familyId,
      );
      const prompt = marinaraCyaCastPrompt(
        settled.menu,
        cyaStoryBefore(game),
        members.map((one) => one.name),
        settledNames,
        settled.story ? storyFightPromptText(settled.story, []) : settled.note,
      );
      for (let times = 0; times < 2 && !cast; times++) {
        const asked = await game.ask(db, chatId, prompt);
        if (asked.ok) cast = readMarinaraCyaCast(asked.answer, settled.menu, !!settled.placeFoes);
        else logger.warn("[game/cya:marinara] chatId=%s: %s", chatId, asked.error);
      }
      if (!cast && settled.placeFoes) cast = { briefs: [], listens: [], openings: [] };
    }
    if (!cast)
      throw new CyaRefused("The fight could not be set up: nobody it is against could be made out. Try again.");

    const names = members.map((one) => one.name);
    const bonds = gameBondsAfterReplies(gameBondBook(meta), (await gameRepliesBefore(db, chatId)).all, names);
    const seed = crypto.randomUUID();
    const chat = await createChatsStorage(db).getById(chatId);
    const started = marinaraFightStart({
      gameId: chatId,
      day: gameDay(meta),
      close: gameBondsJoint(bonds, names),
      classic: await marinaraCardClassicByName(db, chat, (setup as { personaId?: string | null }).personaId ?? null),
      cards: activeGamePartyCards(meta),
      party: members.map((one) => ({
        ...one,
        side: "player",
        hp: 1,
        maxHp: 1,
        attack: 1,
        defense: 1,
        speed: 1,
        level: 1,
      })) as unknown as Combatant[],
      enemies: cast.briefs as unknown as Combatant[],
      difficulty: normalizeGameDifficulty(setup.difficulty),
      storyFight: !!settled.story,
      setting,
      ...(settled.placeFoes ? { placeFoes: settled.placeFoes as MarinaraEncounterFoe[] } : {}),
      seed,
      away: roomAwayCharacters(meta),
    });
    if (!started.party.length) throw new CyaRefused("Nobody in the party can fight.");
    for (const note of started.notes) logger.info("[game/cya:marinara] %s", note);
    // A card made now (a first fight) is kept, as Turn-Based keeps it.
    if (started.cards) {
      const made = new Map(
        started.cards.flatMap((card) =>
          typeof card.name === "string" && card.marinara ? [[nameKey(card.name), card] as const] : [],
        ),
      );
      await createChatsStorage(db).patchMetadata(
        chatId,
        (current) => {
          const held = activeGamePartyCards(current) as Array<Record<string, unknown>>;
          const heldNames = new Set(held.map((card) => nameKey(card.name)));
          return {
            gameCharacterCards: [
              ...held.map((card) =>
                !card.marinara && made.has(nameKey(card.name)) ? made.get(nameKey(card.name))! : card,
              ),
              ...[...made.entries()].filter(([key]) => !heldNames.has(key)).map(([, card]) => card),
            ],
          };
        },
        { touchUpdatedAt: false },
      );
    }
    marinaraRecallAffinities(started.fighters, meta.gameMarinaraKnown);

    const profiles: Record<string, CyaMarinaraProfile> = {};
    const tacticsSeed = Math.floor(Math.random() * 0x7fffffff);
    for (const unit of [...started.party, ...started.enemies])
      profiles[unit.id] = { ...unit, tactics: assignCombatTactics(unit, tacticsSeed) } as CyaMarinaraProfile;
    // The player plays their own character, and the companions too where the setup says so.
    const playerRuns = started.party
      .filter((unit) => setup.playerRunsCompanions === true || (player && nameKey(unit.name) === nameKey(player)))
      .map((unit) => unit.id);
    const stacks = (meta.gameInventory as GameInventoryStack[] | undefined) ?? [];
    const purse = await purseOf(db, chatId, meta, stacks);
    const rations = rationStacks(stacks).reduce((sum, stack) => sum + stack.quantity, 0);
    const kept: MarinaraCyaKept = {
      seed,
      dungeonFight: settled.dungeonFight,
      ...(settled.walkId ? { walkId: settled.walkId } : {}),
    };
    const state = createCyaMarinaraFight({
      id: `${chatId}:${game.anchor}`,
      seed: tacticsSeed,
      ...(cast.scene ? { scene: cast.scene } : {}),
      fighters: started.fighters,
      playerRuns: playerRuns.length ? playerRuns : [started.party[0]!.id],
      profiles,
      difficulty: normalizeGameDifficulty(setup.difficulty),
      place: cast.openings,
      coin: purse.marks,
      rations,
      known: Array.isArray(meta.gameCyaKnown) ? (meta.gameCyaKnown as string[]) : [],
      listens: cast.listens,
    });
    state.data = { ...state.data, mrpg: kept, ...(settled.look ? { look: settled.look } : {}) };
    // The room it is fought in, and the meeting on the road, are this fight's: fought once.
    await keepFoughtDungeonSite(db, chatId, settled.held);
    await createChatsStorage(db).patchMetadata(
      chatId,
      {
        gameDungeonFight: settled.dungeonFight ?? null,
        gameCyaCast: { anchor: game.anchor, cast },
        ...(settled.walkId ? { gameRegionWalkFought: settled.walkId } : {}),
      },
      { touchUpdatedAt: false },
    );
    return state;
  },

  async table(game) {
    const { chatId } = game;
    return {
      provider: cyaMarinaraProvider,
      finish: (tx, state) => finishMarinaraCya(tx, chatId, state),
    };
  },
};

/** The foes as Classic's end reads them: the beaten at 0 HP, the bribed for half their XP, those who got away alive. */
export function marinaraCyaPayable(state: CyaState) {
  const result = cyaMarinaraResult(state);
  const byId = new Map(result.foes.map((foe) => [foe.id, foe]));
  const standard = marinaraFoeXp({ tier: "standard" });
  const fighters: MarinaraFighter[] = [];
  const left: MarinaraFighter[] = [];
  for (const fighter of result.fighters) {
    const foe = byId.get(fighter.id);
    if (fighter.side === "party" || !foe) {
      fighters.push(fighter);
      continue;
    }
    // A tamed beast follows its keeper, and pays as one driven off does.
    if (foe.out === "tamed" && fighter.tamedBy) {
      left.push(fighter);
      continue;
    }
    if (foe.reward.xp <= 0) fighters.push({ ...fighter, hp: Math.max(1, fighter.hp) });
    else if (foe.reward.xp < 1)
      fighters.push({
        ...fighter,
        hp: 0,
        windfall: { xp: (marinaraFoeXp(fighter) * foe.reward.xp) / standard, gold: 0, fleeAfterRounds: 0 },
      });
    else fighters.push({ ...fighter, hp: 0 });
  }
  // What drops: the beaten who pay loot (the bribed and those gone took theirs along).
  const looted = fighters.map((fighter) => {
    const foe = byId.get(fighter.id);
    return foe && (!foe.reward.loot || foe.reward.xp <= 0) ? { ...fighter, hp: Math.max(1, fighter.hp) } : fighter;
  });
  return { result, fighters, left, looted };
}

async function finishMarinaraCya(tx: DB, chatId: string, state: CyaState): Promise<string[]> {
  const kept = (state.data?.mrpg ?? { seed: state.id }) as MarinaraCyaKept;
  const { outcome } = cyaSummary(state);
  const { result, fighters, left, looted } = marinaraCyaPayable(state);
  const chats = createChatsStorage(tx);
  const lines: string[] = [];
  const playerName = await gameHomePlayerName(tx, chatId);
  await chats.patchMetadata(
    chatId,
    (current) => {
      const end = marinaraFightEnd({
        state: { fighters, left, credit: {}, draws: 0 },
        outcome,
        cards: activeGamePartyCards(current),
        seed: Number.parseInt(kept.seed.replace(/\D/gu, "").slice(0, 9) || "1", 10),
        permadeath: (current.gameSetupConfig as { permadeath?: boolean } | undefined)?.permadeath === true,
        hurts: {
          day: gameDay(current),
          difficulty: normalizeGameDifficulty(
            (current.gameSetupConfig as { difficulty?: unknown } | undefined)?.difficulty,
          ),
        },
      });
      for (const grown of end.growth) {
        const ups = grown.levelUps.length ? `, now level ${grown.level}` : "";
        if (grown.xp) lines.push(`${grown.name} gains ${Math.round(grown.xp)} XP${ups}.`);
        if (grown.tamed) lines.push(`${grown.name} tamed ${grown.tamed}.`);
        if (grown.fallen) lines.push(`${grown.name} has fallen.`);
        if (grown.hurt) lines.push(`${grown.name} carries an injury (${grown.hurt.part}, ${grown.hurt.days} days).`);
      }
      return {
        ...(end.cards ? companySplitFightCards(current, end.cards, []) : {}),
        gameMarinaraKnown: marinaraLearnAffinities(
          current.gameMarinaraKnown && typeof current.gameMarinaraKnown === "object"
            ? (current.gameMarinaraKnown as Record<string, never>)
            : undefined,
          [...fighters, ...left],
        ),
        gameCyaKnown: result.known,
        ...(outcome === "victory"
          ? {
              gameBonds: gameBondsLived(
                gameBondBook(current),
                [...new Set([...gameCompanionNames(current), playerName ?? ""])].filter((name) =>
                  fighters.some((fighter) => fighter.side === "party" && nameKey(fighter.name) === nameKey(name)),
                ),
                "fought",
              ),
            }
          : {}),
      };
    },
    { metadataQueueHeld: true, touchUpdatedAt: false },
  );

  // What the fight cost the bags (a bribe, food thrown) and what it dropped, in one change.
  const loot =
    outcome === "victory"
      ? await planMarinaraVictoryLoot(tx, chatId, looted, `${state.id}:${kept.seed}:loot`, {
          left: left.filter((one) => !one.tamedBy),
        })
      : null;
  const money = result.spent.coin > 0 ? await gameHomeMoney(tx, chatId).catch(() => null) : null;
  const chat = await chats.getById(chatId);
  const meta = (
    typeof chat?.metadata === "string" ? JSON.parse(chat.metadata || "{}") : (chat?.metadata ?? {})
  ) as Record<string, unknown>;
  const owed =
    result.spent.coin > 0 ? result.spent.coin * Math.max(1, marinaraPriceInCoin(1, marinaraGameItemPlace(meta))) : 0;
  if (loot || owed || result.spent.rations) {
    const done = await applyGameInventoryChangeHeld(tx, chatId, (stacks) => {
      let next = [...stacks];
      let paid = 0;
      if (owed && money) {
        const pay = gameHomePay(next, money, owed);
        if (pay.ok) {
          next = gameHomeGatherCoins(pay.stacks, money, gameHomePayers(pay.stacks));
          paid = owed;
        }
      }
      let eaten = 0;
      for (let left = result.spent.rations; left > 0;) {
        const stack = rationStacks(next).find((one) => one.quantity > 0);
        if (!stack) break;
        const take = Math.min(left, stack.quantity);
        next = next.flatMap((one) =>
          one.id !== stack.id ? [one] : one.quantity > take ? [{ ...one, quantity: one.quantity - take }] : [],
        );
        left -= take;
        eaten += take;
      }
      const added = loot ? addGameLoot(next, loot) : null;
      return {
        stacks: added?.stacks ?? next,
        journal: added?.journal ?? [],
        value: { paid, eaten, dropped: added?.dropped ?? [] },
      };
    });
    const value = done?.value;
    if (value?.paid) lines.push(`Paid out in bribes: ${result.spent.coin} marks' worth of coin.`);
    if (value?.eaten) lines.push(`Food thrown to the beasts: ${value.eaten}.`);
    const dropped = (value?.dropped ?? []).filter((one) => one.quantity > 0);
    if (dropped.length)
      lines.push(
        `Loot: ${dropped.map((one) => `${one.name}${one.quantity > 1 ? ` x${one.quantity}` : ""}`).join(", ")}.`,
      );
  }
  logger.info("[game/cya:marinara] chatId=%s ended %s: %s", chatId, outcome, lines.join(" "));
  return lines;
}
