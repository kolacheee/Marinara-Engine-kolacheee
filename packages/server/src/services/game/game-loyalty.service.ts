// Game: companions' loyalty (hookup plan, phase 9). The rules are shared (game-loyalty.ts); here they meet the game:
// how the story treats a companion, what the days bring, and one who has had enough walking out.
import {
  companyHomeShip,
  lodgingsNights,
  shipAboard,
  shipLifeFromMetadata,
  shipMutinyDays,
  shipMutinyFromMetadata,
} from "@marinara-engine/shared";
import {
  COMPANY_WARNING_TITLE,
  activeGamePartyCards,
  companyFromMetadata,
  gameBondBook,
  gameBondsLived,
  gameLoyaltyAfter,
  gameLoyaltyKept,
  gameLoyaltyBook,
  gameLoyaltyDay,
  gameLoyaltyFromBond,
  gameLoyaltyMove,
  gameReservesFromMetadata,
  type GameNpc,
  type GameSetupConfig,
  type WorldActsPending,
} from "@marinara-engine/shared";
import { characterNamesLikelyMatch, removeMemberFromGameMetadata } from "./game-party-roster.js";
import { addEventEntry, createJournal, type Journal } from "./journal.service.js";
import { reputationModifier } from "./reputation.service.js";

/** The Game Master's word that a companion's own matter is seen through, in a `[reputation:]` tag. */
export const LOYALTY_MATTER_SETTLED = "settled_matter";

/** Every companion's name, active first, without the player's own character. */
export function gameCompanionNames(meta: Record<string, unknown>, player?: string | null): string[] {
  const active = activeGamePartyCards(meta).flatMap((card) =>
    typeof card.name === "string" ? [card.name.trim()] : [],
  );
  const all = [...active, ...gameReservesFromMetadata(meta).map((reserve) => reserve.name)];
  return [...new Set(all)].filter((name) => name && name.toLowerCase() !== player?.trim().toLowerCase());
}

/** A story's kindness or cruelty to a companion moves their loyalty as it moves anyone's bond. Empty when none of the
 *  people named is a companion. */
export function loyaltyBondPatch(
  meta: Record<string, unknown>,
  actions: ReadonlyArray<{ npcId: string; action?: string; impact?: string; modifier?: number }>,
): Record<string, unknown> {
  const people = Array.isArray(meta.gameNpcs) ? (meta.gameNpcs as GameNpc[]) : [];
  const companions = gameCompanionNames(meta);
  const before = gameLoyaltyBook(meta);
  let book = before;
  for (const { npcId, action, impact, modifier } of actions) {
    const called = people.find((npc) => npc.id === npcId)?.name ?? npcId;
    const name =
      companions.find((each) => each.toLowerCase() === called.toLowerCase()) ??
      companions.find((each) => characterNamesLikelyMatch(each, called));
    if (!name) continue;
    if (action === LOYALTY_MATTER_SETTLED) {
      // once, and only a matter that was raised
      if (book[name.toLowerCase()]?.matter === "raised") book = gameLoyaltyAfter(book, name, "settled").book;
      continue;
    }
    const by = gameLoyaltyFromBond(modifier ?? reputationModifier({ action, impact }));
    if (by) book = gameLoyaltyMove(book, name, by).book;
  }
  return book === before ? {} : { gameLoyalty: book };
}

/** What the days since the last look bring the companions, or null when no day has passed. `memberIds` are the
 *  active members' ids by lower-case name; `characterIds` comes back without those who left. */
export function loyaltyDayPatch(
  meta: Record<string, unknown>,
  now: {
    day: number;
    player?: string | null;
    hungry: boolean;
    memberIds: ReadonlyMap<string, string>;
    characterIds: string[];
  },
): { metadata: Record<string, unknown>; characterIds: string[] } | null {
  const last = typeof meta.gameLoyaltyDay === "number" ? meta.gameLoyaltyDay : null;
  if (last !== null && now.day <= last) return null;
  if (meta.gameActiveState === "combat") return null; // nobody walks out of a fight
  // Someone held captive can't walk out, and what they think of the company waits until they are freed.
  const members = companyFromMetadata(meta).members;
  const reserves = gameReservesFromMetadata(meta);
  const captive = new Set(reserves.filter((r) => members[r.id]?.captive).map((r) => r.name));
  // Those posted to a place eat there (settleCompany), not from the party's bags.
  const posted = new Set(reserves.filter((r) => r.post.kind === "place").map((r) => r.name));
  const names = gameCompanionNames(meta, now.player).filter((name) => !captive.has(name));
  let book = gameLoyaltyBook(meta);
  // a long journey told in one line is not a month of hunger
  if (now.hungry && last !== null)
    for (const name of names.filter((each) => !posted.has(each)))
      for (let day = 0; day < Math.min(3, now.day - last); day++) book = gameLoyaltyAfter(book, name, "hungry").book;
  else if (last !== null)
    for (const name of names.filter((each) => !posted.has(each)))
      for (let day = last; day < now.day; day++) book = gameLoyaltyKept(book, name);
  // how everybody slept (ships/berths.ts): no bed, a shared bed, a room shared against their wishes or with someone
  // they can't stand, the bed's quality
  if (last !== null) book = lodgingsNights(meta, book, now.day - last, now.player).book;
  // the crew living aboard the company's ship share one mood: grumbling, refusing orders, mutiny (ships/mutiny.ts)
  // (only on a full life at sea: a ship kept to travel or for the trade never turns to mutiny, ships/life.ts)
  const mutiny =
    last !== null && companyHomeShip(meta) && shipLifeFromMetadata(meta) === "full"
      ? shipMutinyDays(
          shipMutinyFromMetadata(meta),
          book,
          shipAboard(meta).filter((name) => names.includes(name)),
          now.day,
          now.player?.trim() || undefined,
        )
      : null;
  const day = gameLoyaltyDay(book, names, now.day);
  if (mutiny?.leaves.length) day.leaves = [...new Set([...day.leaves, ...mutiny.leaves])];
  // Nobody walks out before the party has heard their warning in a turn: a warning still waiting in the acts to be told
  // holds them, so one long walk can't warn and lose the whole company unseen (Sonnet company playtest, 2026-12-23: a
  // 9-day walk ended with five gone and only journal lines to say so).
  const unheard = ((meta.gameActsPending as WorldActsPending | undefined)?.lines ?? []).join("\n");
  const told = {
    ...day,
    leaves: day.leaves.filter((name) => !unheard.includes(`heard from ${name} that they will leave`)),
  };
  const lines = [
    ...told.warns.map((name) => `heard from ${name} that they will leave within two weeks unless things change`),
    ...told.raises.map(
      (name) =>
        `earned enough of ${name}'s trust to be told of a personal matter: invent one from who ${name} is, bring it up in a quiet scene and let the party help; once it is seen through, add [reputation: npc="${name}" action="${LOYALTY_MATTER_SETTLED}"]`,
    ),
    ...told.leaves
      .filter((name) => !mutiny?.leaves.includes(name))
      .map((name) => `lost ${name}, who had enough and left the company for good`),
    ...(mutiny?.lines ?? []),
  ];
  const metadata: Record<string, unknown> = { gameLoyaltyDay: now.day };
  if (mutiny) metadata.gameShipMutiny = mutiny.held;
  if (last !== null) {
    // Those on the road together get to know each other, as do those who share a post; hunger sours it.
    const days = Math.min(7, now.day - last);
    const road = gameCompanionNames(meta, now.player).filter((name) => !reserves.some((r) => r.name === name));
    const posts = new Map<string, string[]>();
    for (const r of reserves)
      if (!captive.has(r.name)) {
        const at = JSON.stringify(r.post);
        posts.set(at, [...(posts.get(at) ?? []), r.name]);
      }
    const before = gameBondBook(meta);
    let bonds = before;
    // the player is on the road with them, and gets to know them as well
    if (now.player?.trim()) road.push(now.player.trim());
    for (const group of [road, ...posts.values()]) bonds = gameBondsLived(bonds, group, "together", days);
    if (now.hungry) bonds = gameBondsLived(bonds, road, "hungry", Math.min(3, days));
    if (JSON.stringify(bonds) !== JSON.stringify(before)) metadata.gameBonds = bonds;
  }
  if (told.book !== book || Object.keys(told.book).length) metadata.gameLoyalty = told.book;
  if (lines.length) {
    const pending = (meta.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
    metadata.gameActsPending = { lines: [...pending.lines, ...lines].slice(-60), notable: true };
  }
  // The player reads it too, whatever the story makes of it.
  if (told.warns.length || told.leaves.length) {
    let journal = (meta.gameJournal as Journal | undefined) ?? createJournal();
    // why, and what would change it (Sonnet company playtest, 2026-12-23: five warnings with no reason)
    const starved = now.hungry ? new Set(names.filter((each) => !posted.has(each))) : new Set<string>();
    for (const name of told.warns)
      journal = addEventEntry(
        journal,
        COMPANY_WARNING_TITLE,
        `${name} will leave within two weeks unless things change${starved.has(name) ? ", after going hungry on the road" : ""}. Every day they are fed wins a little back; work they enjoy and kind treatment in the story win more.`,
      );
    for (const name of told.leaves)
      journal = addEventEntry(journal, COMPANY_WARNING_TITLE, `${name} has left the company.`);
    metadata.gameJournal = journal;
  }
  if (!told.leaves.length) return { metadata, characterIds: now.characterIds };
  return withoutCompanions(meta, told.leaves, metadata, now);
}

/** The game without those who left: out of the party or the reserve, their card with them. */
function withoutCompanions(
  meta: Record<string, unknown>,
  leaves: readonly string[],
  metadata: Record<string, unknown>,
  now: { memberIds: ReadonlyMap<string, string>; characterIds: string[] },
) {
  const gone = new Set(leaves.map((name) => name.toLowerCase()));
  const stay = (name: unknown) => typeof name !== "string" || !gone.has(name.trim().toLowerCase());
  let current = meta;
  let characterIds = now.characterIds;
  let patch: Record<string, unknown> = {};
  for (const name of gone) {
    const removedId = now.memberIds.get(name);
    if (!removedId) continue;
    const left = removeMemberFromGameMetadata({
      current,
      removedId,
      removedName: name,
      fallbackSetupConfig: (meta.gameSetupConfig ?? {}) as GameSetupConfig,
      chatCharacterIds: characterIds,
    });
    patch = { ...patch, ...left.patch };
    current = { ...current, ...left.patch };
    characterIds = left.mergedChatCharacterIds;
  }
  const cards = (Array.isArray(meta.gameCharacterCards) ? meta.gameCharacterCards : []) as Array<{ name?: unknown }>;
  return {
    metadata: {
      ...patch,
      ...metadata,
      gameReserves: gameReservesFromMetadata(meta).filter((reserve) => stay(reserve.name)),
      gameCharacterCards: cards.filter((card) => stay(card.name)),
      // one who left starts afresh if hired again: their old warning made a rehired companion walk out within days,
      // unwarned (Sonnet company playtest, 2026-12-23: Aldren and Lyra, rehired for 8 silver each)
      gameLoyalty: Object.fromEntries(
        Object.entries((metadata.gameLoyalty ?? meta.gameLoyalty ?? {}) as Record<string, unknown>).filter(([key]) =>
          stay(key),
        ),
      ),
    },
    characterIds,
  };
}
