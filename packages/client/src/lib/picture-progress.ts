// Polls the server for which picture of a multi-picture request is being drawn (a sticker sheet or faces drawn one
// at a time), for the "Making picture 2 of 4…" line. The request names the id; see newPictureProgressId.
import { api } from "./api-client";

type Progress = { current: number; total: number };

const POLL_MS = 1500;

/** Starts polling; the returned function stops it. Failed reads are skipped: the line is only a courtesy. */
export function pollPictureProgress(progressId: string, onProgress: (progress: Progress | null) => void): () => void {
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const tick = async () => {
    try {
      const { progress } = await api.get<{ progress: Progress | null }>(
        `/characters/avatar-generation/progress/${encodeURIComponent(progressId)}`,
      );
      // A single picture needs no count.
      if (!stopped && progress && progress.total > 1) onProgress(progress);
    } catch {
      /* the next tick tries again */
    }
    if (!stopped) timer = setTimeout(tick, POLL_MS);
  };
  timer = setTimeout(tick, POLL_MS);
  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
  };
}
