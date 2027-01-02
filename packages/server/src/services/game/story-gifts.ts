// Game: what a maker's story hands to the party with a reply is theirs once. The Game Master, told of it, now and then
// hands it over as well, under a name of its own ("the talisman" beside the story's "Cowl talisman").

const GIFT = /\[inventory:[^\]]*\baction="add"[^\]]*\]/giu;
const SMALL = new Set(["a", "an", "the", "of", "old", "small", "her", "his", "their", "from", "s"]);

const wordsOf = (name: string) =>
  new Set((name.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((word) => !SMALL.has(word)));
const itemOf = (tag: string) => /\bitem="([^"]+)"/iu.exec(tag)?.[1] ?? "";
const within = (a: Set<string>, b: Set<string>) => a.size > 0 && [...a].every((word) => b.has(word));

/** The reply without a second hand-over of what the story's own tags before it give: the same item, or one whose name
 *  only leaves out or adds words. One that is paid for, or bought, is another. */
export function withoutGiftsAgain(reply: string, given: string): string {
  const gifts = [...given.matchAll(GIFT)].map((tag) => wordsOf(itemOf(tag[0])));
  if (!gifts.length) return reply;
  return reply.replace(GIFT, (tag) => {
    const words = wordsOf(itemOf(tag));
    const at = gifts.findIndex((gift) => within(words, gift) || within(gift, words));
    if (at < 0) return tag;
    gifts.splice(at, 1);
    return "";
  });
}

/** The reply with what an open quest is after marked as the story's to give: a failed check beside it is a hitch in the
 *  telling, and the thing told as carried off stays carried off (live playtest, 2027-01-01: the stolen saddle was refused
 *  on a failed check and the quest went on without it). `quests` are the words of the open quests. */
export function withQuestItemsSourced(reply: string, quests: string): string {
  const sought = wordsOf(quests);
  return reply.replace(GIFT, (tag) => {
    if (/\b(?:source|from)\s*=/iu.test(tag)) return tag;
    const words = [...wordsOf(itemOf(tag))];
    const found = words.filter((word) => sought.has(word));
    const meant = sought.has(words.at(-1) ?? "") && found.length >= Math.min(2, words.length);
    return meant ? tag.replace(/\]$/u, ' source="story"]') : tag;
  });
}
