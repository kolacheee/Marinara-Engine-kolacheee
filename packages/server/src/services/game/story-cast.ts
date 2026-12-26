// People the Game Master makes up as it goes: whoever speaks in a reply under a name of their own goes into the journal
// (Sonnet playtests, 2026-12-24: without the trackers an invented smith or informant was in no list, and the Game Master
// forgot them). A fork feature of games with a world; the world's own people come from their sheets (worldPersonNpc).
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

/** Words that say how somebody looks. */
const LOOKS =
  /\b(?:tall|short|square|broad|stocky|heavyset|burly|wiry|lanky|gangly|gaunt|thin|slim|slender|plump|stout|fat|bald(?:ing)?|(?:\w+-)?haired|hair|braids?|beard(?:ed)?|moustache|stubble|(?:\w+-)?eyed|(?:\w+-)?faced|freckle[sd]?|scar(?:red|s)?|wrinkled|weathered|tattoo(?:ed|s)?|skin(?:ned)?|spectacles|glasses|young|old|elderly|middle-aged|teenage|boy|girl|man|woman|lad|lass|wears?|wearing|dressed|clad|coat|jacket|vest|apron|robes?|cloak|hood(?:ed)?|hat|cap|uniform|smock|dress|shawl|scarf|armou?r)\b/giu;
const looks = (sentence: string) => new Set(sentence.toLowerCase().match(LOOKS) ?? []).size;

/** The sentence that says who somebody is on their first appearance: one that names them and tells how they look, else
 *  one told just before they first speak that pictures a person ("a lanky boy with a mop of ginger hair"). Nothing else
 *  will do: "Rusk lets out a breath" and "The nearest is Wolak's Flowers" were kept as people's descriptions (Sonnet
 *  modern and 1920s playtests, 2026-12-25), and a later reply may still say how they look. */
function toldOf(
  name: string,
  segments: ReadonlyArray<{ type: string; content: string; speaker?: string }>,
  others: readonly string[],
  used: Set<string>,
): string | undefined {
  const sentences = (from: ReadonlyArray<{ type: string; content: string }>) =>
    from
      .filter((segment) => segment.type === "narration")
      .flatMap((segment) => segment.content.split(/(?<=[.!?…])\s+/u))
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence && !/["“”]/u.test(sentence));
  const best = (from: string[], least: number) =>
    from.reduce<string | undefined>(
      (kept, sentence) => (looks(sentence) >= Math.max(least, kept ? looks(kept) : 0) ? sentence : kept),
      undefined,
    );
  const named = sentences(segments).filter((sentence) => worldNameTold(name, sentence));
  const first = segments.findIndex((segment) => segment.speaker?.trim() === name);
  const before = sentences(
    segments
      .slice(0, first)
      .filter((segment) => segment.type === "narration")
      .slice(-3),
  ).filter((sentence) => !used.has(sentence) && !others.some((other) => other && worldNameTold(other, sentence)));
  const told = best(named, 1) ?? best(before, 2);
  if (told) used.add(told);
  return told;
}

/** Words of a talk with somebody who isn't there. */
const OVER_A_LINE =
  /\b(?:(?:tele)?phones?|cellphones?|voicemail|radio|walkie|handset|intercom|holo(?:gram|call)?s?|comms?|video ?call|speakerphone|letter|sending stone)\b/iu;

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
  const used = new Set<string>();
  const speakers = [...args.party, ...segments.flatMap((segment) => segment.speaker?.trim() ?? [])];
  let seen = false;
  // Where somebody was last seen follows whoever speaks in the scene; a voice on a line may be anywhere (Sonnet bunker
  // playtest, 2026-12-26: a man who had left stayed listed at the shelter).
  const here = OVER_A_LINE.test(reply) ? undefined : args.place?.trim();
  const people = kept.map((known) => {
    const spoke =
      !!here &&
      known.location !== here &&
      segments.some((segment) => segment.speaker && sameName(ownWords(segment.speaker), ownWords(known.name)));
    if (spoke) seen = true;
    const npc = spoke ? { ...known, location: here } : known;
    const label = npc.description ? undefined : speakers.find((said) => sameName(ownWords(said), ownWords(npc.name)));
    if (!label || args.party.includes(label)) return npc;
    const told = toldOf(
      label,
      segments,
      speakers.filter((other) => other !== label),
      used,
    );
    if (!told) return npc;
    seen = true;
    return { ...npc, description: told.slice(0, 240), descriptionSource: "narration" as const };
  });
  for (const { speaker } of segments) {
    const name = speaker?.trim();
    if (!name || !storyOwnName(name, reply)) continue;
    const own = ownWords(name);
    if (known.some((each) => sameName(each, own))) continue;
    known.push(own);
    const others = speakers.filter((other) => other !== name);
    const told = toldOf(name, segments, others, used);
    added.push({
      id: crypto.randomUUID(),
      name,
      emoji: "👤",
      description: told?.trim().slice(0, 240) ?? "",
      ...(told ? { descriptionSource: "narration" as const } : {}),
      location: args.place ?? "",
      reputation: 0,
      notes: [],
    });
  }
  if (!added.length && !seen && kept.length === npcs.length) return {};
  return { gameNpcs: [...people, ...added], gameStoryCast: { messageId, ids: added.map((npc) => npc.id) } };
}
