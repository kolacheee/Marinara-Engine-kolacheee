// ──────────────────────────────────────────────
// Routes: dev notes (fork, development only). The in-game dev chat (client components/devchat) sends a note,
// the frame it was about and a snapshot of the game here; each lands in the repo's .devnotes/ folder as
// <id>.png (the frame, marks drawn on), <id>.raw.png (the frame as captured) and <id>.json (note, state, status).
// The /devnotes command or tools/devnotes/watch.mjs then fixes each "new" note and marks it "processed".
// Registered only when the server is not a production build (or MARINARA_DEVNOTES=1); never shipped to players.
// ──────────────────────────────────────────────
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { FastifyInstance } from "fastify";
import { getNodeEnv } from "../config/runtime-config.js";
import { requirePrivilegedAccess } from "../middleware/privileged-gate.js";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const MAX_NOTE = 4000;
const MAX_PNG_BYTES = 24 * 1024 * 1024;

/** Whether this server takes dev notes: development builds, or a production build started with MARINARA_DEVNOTES=1. */
export function devNotesEnabled() {
  const flag = process.env.MARINARA_DEVNOTES?.trim();
  if (flag === "0" || flag === "false") return false;
  return getNodeEnv() !== "production" || flag === "1" || flag === "true";
}

/** The notes folder: DEVNOTES_DIR, else .devnotes/ in the repo the server runs from. */
export function devNotesDir() {
  const set = process.env.DEVNOTES_DIR?.trim();
  return set ? resolve(set) : join(REPO_ROOT, ".devnotes");
}

const pngOf = (dataUrl: unknown) => {
  if (typeof dataUrl !== "string") return null;
  const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) return null;
  const bytes = Buffer.from(match[1]!, "base64");
  return bytes.length > 8 && bytes.length <= MAX_PNG_BYTES && bytes.readUInt32BE(0) === 0x89504e47 ? bytes : null;
};

const slugOf = (note: string) =>
  note
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "note";

interface NoteBody {
  note?: string;
  png?: string;
  raw?: string;
  marks?: unknown;
  state?: unknown;
  by?: string;
  took?: unknown;
}

export async function devNotesRoutes(app: FastifyInstance) {
  // ── POST / ── a note with its frame and the game's state
  app.post<{ Body: NoteBody }>("/", { bodyLimit: 64 * 1024 * 1024 }, async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "Dev notes", loopbackOnly: true })) return;
    const body = req.body ?? {};
    const note = typeof body.note === "string" ? body.note.trim().slice(0, MAX_NOTE) : "";
    const png = pngOf(body.png);
    if (!note && !png) return reply.status(400).send({ error: "A note or a screenshot is needed." });
    const raw = pngOf(body.raw);
    const dir = devNotesDir();
    await mkdir(dir, { recursive: true });
    const now = new Date();
    const id = `${now.toISOString().replace(/[:.]/g, "-").replace("Z", "")}_${slugOf(note)}`;
    const by = typeof body.by === "string" && body.by.trim() ? body.by.trim().slice(0, 80) : "player";
    const record = {
      id,
      status: "new" as const,
      createdAt: now.toISOString(),
      by,
      note,
      screenshot: png ? `${id}.png` : null,
      rawScreenshot: raw ? `${id}.raw.png` : null,
      marks: Array.isArray(body.marks) ? body.marks.slice(0, 50) : [],
      state: body.state ?? null,
      capture: body.took ?? null,
      fix: null as null | { summary: string; commit?: string; at: string },
    };
    if (png) await writeFile(join(dir, `${id}.png`), png);
    if (raw) await writeFile(join(dir, `${id}.raw.png`), raw);
    await writeFile(join(dir, `${id}.json`), JSON.stringify(record, null, 2) + "\n");
    req.log.info({ id, dir }, "[devnotes] saved");
    return { id, dir, json: join(dir, `${id}.json`) };
  });

  // ── GET / ── the notes so far (newest first), without their state
  app.get("/", async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "Dev notes", loopbackOnly: true })) return;
    const dir = devNotesDir();
    const names = await readdir(dir).catch(() => [] as string[]);
    const notes = [];
    for (const name of names
      .filter((n) => n.endsWith(".json"))
      .sort()
      .reverse()
      .slice(0, 100)) {
      try {
        const rec = JSON.parse(await readFile(join(dir, name), "utf8"));
        notes.push({
          id: rec.id,
          status: rec.status,
          by: rec.by,
          note: rec.note,
          createdAt: rec.createdAt,
          fix: rec.fix,
        });
      } catch {
        // a note being written or hand-edited: skipped
      }
    }
    return { dir, notes };
  });
}
