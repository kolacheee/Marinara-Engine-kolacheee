// People the Game Master makes up as it goes: whoever speaks in a reply under a name of their own goes into the journal
// (Sonnet playtests, 2026-12-24: without the trackers an invented smith or informant was in no list, and the Game Master
// forgot them). A fork feature of games with a world; the world's own people come from their sheets (worldPersonNpc).
import { randomUUID } from "node:crypto";
import {
  gameReservesFromMetadata,
  parseGameNarrationSegments,
  worldNameTold,
  type GameNpc,
} from "@marinara-engine/shared";

/** Who a reply added, so another telling of it takes them out again. */
interface StoryCast {
  messageId: string;
  ids: string[];
}

/** Labels that are a part played, not a name. */
const PARTS =
  /\b(guards?|guardsman|merchant|trader|vendor|clerk|innkeeper|barkeep|bartender|waiter|waitress|host|hostess|cook|smith|blacksmith|driver|captain|sergeant|officer|soldier|bandit|thug|raider|farmer|sailor|priest|nurse|doctor|man|woman|boy|girl|child|kid|stranger|figure|voice|crowd|villagers?|townsfolk|passer-?by|caller|dispatcher|operator|announcer|intercom|radio|system|computer|narrator|guide|gm|game master|everyone|all|both|unknown|someone|leader|foreman|shopkeeper|keeper|watchman|gatekeeper|messenger|beggar|noble|servant|apprentice)\b/iu;

/** The words of a name that are the person's own: "Captain Rhea Voss" is Rhea Voss, "the Innkeeper" nobody. */
const ownWords = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter((word) => word && !PARTS.test(word) && !NO_NAME.test(word))
    .map((word) => word.toLowerCase());
const NO_NAME = /^(?:old|young|the|a|an|tall|first|second|third|hooded|detective|sir|lord|lady|dame|mrs?|ms|dr)\.?$/iu;
/** One of them is the other's name, whole or in part. */
const sameName = (one: readonly string[], other: readonly string[]) =>
  one.length > 0 && other.length > 0 && (one.every((w) => other.includes(w)) || other.every((w) => one.includes(w)));

/** Whether a speaker's label is somebody's own name. */
export function storyOwnName(label: string, reply: string): boolean {
  const words = label.trim().split(/\s+/);
  if (!label.trim() || words.length > 4 || label.length > 60 || /[\d()[\]:"?&/,]/u.test(label)) return false;
  if (!words.every((word) => /^\p{Lu}/u.test(word) || /^(?:of|the|de|la|le|von|van|der|al|ibn|bint)$/u.test(word)))
    return false;
  // a part with a name behind it is a name ("Captain Rhea Voss", "Old Marrin"); a part alone is not
  if (!ownWords(label).length) return false;
  // "the Ferryman": told with an article, it is a part too
  const said = label.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return !new RegExp(`\\b(?:the|an?)\\s+${said}\\b`, "iu").test(reply);
}

/** The journal's people after a reply is told, or an empty patch when it names nobody new. */
export function storyCastMetadata(args: {
  metadata: Record<string, unknown>;
  messageId: string;
  reply: string;
  /** The reply goes on where the message stopped: who it added before stays. */
  continues?: boolean;
  /** The player and the party, who are never people met. */
  party: readonly string[];
  place: string | undefined;
}): Record<string, unknown> {
  const { metadata, messageId, reply } = args;
  const cast = metadata.gameStoryCast as StoryCast | null | undefined;
  const again = new Set(cast?.messageId === messageId && !args.continues ? cast.ids : []);
  const npcs = Array.isArray(metadata.gameNpcs) ? (metadata.gameNpcs as GameNpc[]) : [];
  // told again, whoever only the last telling had goes, unless something has been kept of them since
  const kept = npcs.filter(
    (npc) => !again.has(npc.id) || npc.notes.length > 0 || npc.reputation !== 0 || !!npc.avatarUrl || !!npc.ttsVoice,
  );
  const cards = Array.isArray(metadata.gameCharacterCards) ? (metadata.gameCharacterCards as { name?: unknown }[]) : [];
  const known = [
    ...args.party,
    ...kept.map((npc) => npc.name),
    ...cards.map((card) => String(card?.name ?? "")),
    ...gameReservesFromMetadata(metadata).map((reserve) => reserve.name),
  ].map(ownWords);
  const segments = parseGameNarrationSegments({ id: messageId, content: reply }, false);
  const added: GameNpc[] = [];
  for (const { speaker } of segments) {
    const name = speaker?.trim();
    if (!name || !storyOwnName(name, reply)) continue;
    const own = ownWords(name);
    if (known.some((each) => sameName(each, own))) continue;
    known.push(own);
    const told = segments
      .filter((segment) => segment.type === "narration")
      .flatMap((segment) => segment.content.split(/(?<=[.!?…])\s+/u))
      .find((sentence) => worldNameTold(name, sentence));
    added.push({
      id: randomUUID(),
      name,
      emoji: "👤",
      description: told?.trim().slice(0, 240) ?? "",
      ...(told ? { descriptionSource: "narration" as const } : {}),
      location: args.place ?? "",
      reputation: 0,
      notes: [],
    });
  }
  if (!added.length && kept.length === npcs.length) return {};
  return { gameNpcs: [...kept, ...added], gameStoryCast: { messageId, ids: added.map((npc) => npc.id) } };
}
