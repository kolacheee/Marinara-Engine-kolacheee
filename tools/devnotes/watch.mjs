#!/usr/bin/env node
// Dev notes watcher (fork, development only): runs headless Claude Code on each new note in .devnotes/ as it
// lands, one note at a time, with a limited tool list. Off unless you start it:
//
//   node tools/devnotes/watch.mjs            watch and fix notes as they come (Ctrl+C stops)
//   node tools/devnotes/watch.mjs --once     fix the notes waiting now, then exit
//   options: --dir <path> (default .devnotes, or $DEVNOTES_DIR), --model <id>, --interval <seconds> (default 5),
//            --settle <seconds> (a note waits this long before it is taken, default 20, so a burst can be batched)
//
// Each run follows tools/devnotes/PROCESS.md (the same steps as the /devnotes command): fix, summary into the
// note, status "processed" or "needs-human", one commit per fix with the note in its message.
// A fix can change files the running dev server watches (the page may reload): use --once after a playtest if
// that gets in the way.
import { spawn } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const DIR = resolve(ROOT, opt("dir", process.env.DEVNOTES_DIR || ".devnotes"));
const ONCE = args.includes("--once");
const MODEL = opt("model", "");
const INTERVAL = Number(opt("interval", "5")) * 1000;
const SETTLE = Number(opt("settle", ONCE ? "0" : "20")) * 1000;

// What headless Claude Code may use: read/search/edit files, type-check, and git only to look and commit.
const ALLOWED = [
  "Read",
  "Grep",
  "Glob",
  "Edit",
  "Write",
  "Bash(git status:*)",
  "Bash(git diff:*)",
  "Bash(git log:*)",
  "Bash(git show:*)",
  "Bash(git add:*)",
  "Bash(git commit:*)",
  "Bash(git rev-parse:*)",
  "Bash(pnpm --filter @marinara-engine/client exec tsc:*)",
  "Bash(pnpm --filter @marinara-engine/server exec tsc:*)",
  "Bash(pnpm --filter @marinara-engine/shared exec tsc:*)",
  "Bash(pnpm --filter @marinara-engine/shared build:*)",
];
const DENIED = ["Bash(git push:*)", "Bash(git reset:*)", "Bash(git checkout:*)", "Bash(rm:*)", "WebFetch", "WebSearch"];

const waiting = () => {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => join(DIR, name))
    .filter((file) => {
      try {
        const note = JSON.parse(readFileSync(file, "utf8"));
        return note.status === "new" && Date.now() - statSync(file).mtimeMs >= SETTLE;
      } catch {
        return false;
      }
    });
};

function runClaude(file) {
  const id = file
    .split("/")
    .pop()
    .replace(/\.json$/, "");
  const prompt = [
    `Process exactly one dev note: ${file} (its screenshot is ${file.replace(/\.json$/, ".png")}).`,
    `Follow ${join(ROOT, "tools/devnotes/PROCESS.md")} for this one note only; leave every other note alone.`,
    `Finish with one line: ${id}, status, commit, summary.`,
  ].join("\n");
  const cli = [
    "-p",
    prompt,
    "--allowedTools",
    ...ALLOWED,
    "--disallowedTools",
    ...DENIED,
    "--add-dir",
    DIR,
    ...(MODEL ? ["--model", MODEL] : []),
  ];
  return new Promise((done) => {
    const child = spawn("claude", cli, { cwd: ROOT, stdio: ["ignore", "inherit", "inherit"] });
    child.on("error", (error) => {
      console.error(`[devnotes] could not start claude: ${error.message}`);
      done(1);
    });
    child.on("exit", (code) => done(code ?? 1));
  });
}

let busy = false;
async function sweep() {
  if (busy) return;
  busy = true;
  try {
    for (const file of waiting()) {
      console.log(`[devnotes] ${new Date().toISOString()} fixing ${file}`);
      const code = await runClaude(file);
      // a run that died before finishing leaves the note marked, never "new" again (so it is not retried forever)
      try {
        const note = JSON.parse(readFileSync(file, "utf8"));
        // the time is the watcher's, not the model's guess
        if (note.fix && note.status !== "new" && note.status !== "processing") {
          note.fix.at = new Date().toISOString();
          writeFileSync(file, JSON.stringify(note, null, 2) + "\n");
        }
        if (note.status === "new" || note.status === "processing") {
          note.status = "needs-human";
          note.fix = {
            summary: `Headless run ended (exit ${code}) without finishing this note.`,
            at: new Date().toISOString(),
          };
          writeFileSync(file, JSON.stringify(note, null, 2) + "\n");
        }
        console.log(`[devnotes] ${note.id}: ${note.status}${note.fix?.commit ? ` (${note.fix.commit})` : ""}`);
      } catch (error) {
        console.error(`[devnotes] ${file}: ${error.message}`);
      }
    }
  } finally {
    busy = false;
  }
}

console.log(`[devnotes] ${ONCE ? "fixing waiting notes in" : "watching"} ${DIR}`);
await sweep();
if (!ONCE) setInterval(() => void sweep(), INTERVAL);
