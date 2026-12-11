// ──────────────────────────────────────────────
// Progress of a picture drawn in several requests
// ──────────────────────────────────────────────
// A sticker or emoji sheet on a tag model (NovelAI) is drawn one sticker at a time inside one request. The Create
// with AI window names a progress id with the request and asks for it while it waits, so it can say "Making picture
// 2 of 4…" as the sprite generator does. In memory only: a restart loses nothing but the line.

export type PictureProgress = { current: number; total: number };

/** Entries left behind by a request that never finished are dropped after this long. */
const STALE_AFTER_MS = 30 * 60 * 1000;
/** Bounds what one client can make the server hold. */
const MAX_ENTRIES = 200;
const PROGRESS_ID = /^[A-Za-z0-9_-]{1,64}$/;

const entries = new Map<string, PictureProgress & { at: number }>();

export function isPictureProgressId(id: unknown): id is string {
  return typeof id === "string" && PROGRESS_ID.test(id);
}

function dropStale(now: number) {
  for (const [id, entry] of entries) {
    if (now - entry.at > STALE_AFTER_MS) entries.delete(id);
  }
  // Oldest first (insertion order): past the cap, the oldest go.
  while (entries.size > MAX_ENTRIES) {
    const oldest = entries.keys().next().value;
    if (oldest === undefined) break;
    entries.delete(oldest);
  }
}

/** Says which picture of how many is being drawn now (1-based). Ignored for a missing or malformed id. */
export function setPictureProgress(id: unknown, current: number, total: number) {
  if (!isPictureProgressId(id)) return;
  const now = Date.now();
  entries.delete(id);
  entries.set(id, { current, total, at: now });
  dropStale(now);
}

export function getPictureProgress(id: unknown): PictureProgress | null {
  if (!isPictureProgressId(id)) return null;
  const entry = entries.get(id);
  return entry ? { current: entry.current, total: entry.total } : null;
}

export function clearPictureProgress(id: unknown) {
  if (isPictureProgressId(id)) entries.delete(id);
}
