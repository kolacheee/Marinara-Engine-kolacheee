// @ts-nocheck
// Which words mean a house somebody lives in, and no shop, hall or school.
const DWELLING = /\b(cottage|cabin|hut|farmhouse|homestead|homes?|dwelling|bedroom|sick-?room|apartment|flat|(?:tool|wood|garden|boat)?-?shed|cellar|outhouse|out-?building|shack|hide-?out|safe-?house)\b/i;
/** Rooms of somebody's own house: "the professor's study" was a school with rows of desks (2026-12-28). */
const HOUSE_ROOM = /^(?:the )?(?:(?:ransacked|private|upstairs|back|front) )?(?:study|parlou?r|(?:sitting|living|dining|drawing) ?room|kitchen|attic|nursery)$/i;
/** Whether the words name a house where people live, or a room of one. */
export const isDwelling = (words) => { const name = String(words).trim(); return DWELLING.test(name) || HOUSE_ROOM.test(name.replace(/^.*['’]s\s+/, '')); };
