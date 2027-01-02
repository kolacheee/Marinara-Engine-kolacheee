// Game: what a maker's story hands to the party with a reply is theirs once. The Game Master, told of it, now and then
// hands it over as well, under a name of its own ("the talisman" beside the story's "Cowl talisman").

const GIFT = /\[inventory:[^\]]*\baction="add"[^\]]*\]/giu;
const EARNING = /\[inventory:[^\]]*\baction="earn"[^\]]*\]/giu;
/** An earning as its count and coin, however the tag writes it: amount="40 silver", or item="silver" count="40". */
const earned = (tag: string) => {
  const of = (key: string) => new RegExp(`\\b${key}="([^"]*)"`, "iu").exec(tag)?.[1]?.trim() ?? "";
  const said = of("amount") || `${of("count") || of("quantity") || "1"} ${of("item") || of("items")}`;
  const [, count, coin = ""] = /^(\d+)\s*(.*)$/u.exec(said) ?? [];
  const named = coin
    .toLowerCase()
    .replace(/\b(?:pieces?|coins?)\b/gu, "")
    .trim()
    .replace(/s$/u, "");
  return count ? `${Number(count)} ${named}` : "";
};
const SMALL = new Set(["a", "an", "the", "of", "old", "small", "her", "his", "their", "from", "s"]);

const wordsOf = (name: string) =>
  new Set((name.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((word) => !SMALL.has(word)));
const itemOf = (tag: string) => /\bitem="([^"]+)"/iu.exec(tag)?.[1] ?? "";
const within = (a: Set<string>, b: Set<string>) => a.size > 0 && [...a].every((word) => b.has(word));

/** The reply without a second hand-over of what the story's own tags before it give: the same item, or one whose name
 *  only leaves out or adds words. One that is paid for, or bought, is another. */
export function withoutGiftsAgain(reply: string, given: string): string {
  const gifts = [...given.matchAll(GIFT)].map((tag) => wordsOf(itemOf(tag[0])));
  // Its money too: a reward was paid by the story and then by the Game Master (live playtest, 2027-01-02).
  const sums = [...given.matchAll(EARNING)].map((tag) => earned(tag[0]));
  reply = reply.replace(EARNING, (tag) => {
    const at = sums.findIndex((sum) => sum !== "" && sum === earned(tag));
    if (at < 0) return tag;
    sums.splice(at, 1);
    return "";
  });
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
