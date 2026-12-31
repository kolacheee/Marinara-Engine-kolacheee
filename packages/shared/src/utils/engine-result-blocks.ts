/** Strip the Engine's complete result blocks from a player's message, the combat recap and the report
 *  of an item used, without retrying every unclosed opening tag. */
export function stripEngineResultBlocks(content: string): string {
  return stripResultBlocks(stripResultBlocks(content, /\[\/?combat_result\]/gi), /\[\/?item_used\]/gi).replace(
    ENGINE_NOTE,
    "",
  );
}

/** How the Game Master reads back a check of an earlier turn (`checkRecordsAsHistoryNotes`). A model that writes one
 *  into a new turn made its roll up, and the player read it in the story (Sonnet GURPS playtest, 2026-12-26). */
const ENGINE_NOTE =
  / ?\(Engine(?: roll(?: for [^:()\n]{1,80})?)?: [^()\n]{0,400}(?:\([^()\n]{0,200}\)[^()\n]{0,200}){0,6}\)/g;

function stripResultBlocks(content: string, tags: RegExp): string {
  // Remove complete blocks with a forward-only scan. A malformed block with repeated opening tags must
  // not search the entire suffix for each one.
  const chunks: string[] = [];
  let from = 0;
  let start: number | undefined;
  for (const tag of content.matchAll(tags)) {
    if (tag[0][1] !== "/") {
      start ??= tag.index;
      continue;
    }
    if (start === undefined) continue;
    chunks.push(content.slice(from, start));
    from = tag.index + tag[0].length;
    start = undefined;
  }
  chunks.push(content.slice(from));
  return chunks.join("");
}
