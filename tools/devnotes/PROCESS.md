# Processing dev notes

Overworld playtests must file their findings this way (see `PLAYTEST.md`). Dev notes come from the in-game dev chat (F1 in a development build, or `window.__devchat.file()` from a
playtesting agent). Each lives in `.devnotes/` at the repo root (or `$DEVNOTES_DIR`):

- `<id>.json`: `note`, `by` (`player` or the agent's name), `status`, `state` (the game's moment, see below), `marks`, `fix`
- `<id>.png`: the frame the note is about, any boxes/arrows drawn on in red (the dev chat window is never in it)
- `<id>.raw.png`: the same frame without marks (only when there are marks)

`state` holds what is needed to find the moment again: `chatId`, `url`, `views` (which game views were on screen,
by `data-component`), `scene` (3D Overworld camera `target` cell, `distance`, `pitch`, `season`, `night`, `party`
cell), `world` (seed, generator version, kit), `metadata` (the chat's game keys: time, weather, place, ruleset ...),
`overworld` (the server's Overworld read), `gameState`, `encounter` (when a fight is on), `errors` (recent console
errors and warnings), `viewport`.

## For each note whose `status` is `"new"` (oldest first, by file name)

1. Set its `status` to `"processing"` in the JSON first, so no other run takes it.
2. Read the note and look at the PNG (and the raw PNG when marks hide something). The marks show where to look.
   Read `state.errors` and `state.views` before guessing.
3. Find the code that causes it. The game UI is `packages/client/src/components/game/`; the 3D Overworld scene is
   `packages/client/src/lib/overworld3d/` (dungeons `lib/dungeon3d/`, combat board `lib/board3d/`); shared world
   logic `packages/shared/src/features/world/`; server game routes `packages/server/src/routes/game*.ts`.
4. Make the smallest fix for the cause. Don't reformat unrelated code, and don't touch art assets.
   If it is not a bug (works as designed), needs a design call, or you can't find the cause with confidence,
   change no code: set `status` to `"needs-human"` and say why in `fix.summary`.
5. Check what you changed: at least type-check the package you touched
   (`pnpm --filter @marinara-engine/client exec tsc --noEmit -p .`, same for `server` / `shared`).
6. Write `fix` into the note JSON: `{ "summary": "<what was wrong and what you changed, 1-3 sentences>",
"files": ["<changed paths>"] }`, and set `status` to `"processed"`.
7. Commit only the files you changed for this note (never `git add -A`, never the `.devnotes/` folder: it is
   ignored), one commit per note:

   ```
   git add <changed files>
   git commit -m "devnote: <what you fixed, a short whole phrase under 60 chars>" -m "Note <id> (by <by>): <the full note>" -m "Fix: <fix.summary>"
   ```

   No co-author or "Generated with" lines. Then put the commit's short hash in `fix.commit` and its time in `fix.at` (from
   `git log -1 --format=%h%n%cI`) in the note JSON; never guess the time.

Work through every new note, then report one line per note: id, status, commit, summary. Notes with another status
are left alone. A playtest usually leaves several notes about the same thing: fix it once, mark the others
`"processed"` with `fix.summary` pointing at the note that fixed it, and no commit of their own.
