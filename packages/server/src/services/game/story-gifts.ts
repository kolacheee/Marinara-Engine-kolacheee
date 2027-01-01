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
