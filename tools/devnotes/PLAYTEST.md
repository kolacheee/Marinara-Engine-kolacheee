# Playtesting the Overworld: file everything as dev notes

Rule (owner, 2026-12-17): every playtest of the Overworld, by a person or a playtesting agent, files what it
finds through the dev chat, so each finding arrives with its frame and the game's state in `.devnotes/`.
Fixes then go through `/devnotes` or `node tools/devnotes/watch.mjs` (see `PROCESS.md`).

The dev chat exists only in a development build (`pnpm dev`, or the e2e servers). Its notes go to `.devnotes/` at
the repo root, or to `$DEVNOTES_DIR` when the server was started with it.

## People

Press **F1** where something looks or behaves wrong, mark it on the shot (box or arrow), write one line and press
Enter. Keep playing. Every note is kept, so send the batch to `/devnotes` at the end.

## Playtesting agents (Playwright)

File each finding the moment you see it, from the page itself, so the frame is the one you saw:

```ts
const saved = await page.evaluate(() =>
  window.__devchat!.file({
    note: "Party walks through the town wall on the east gate", // one finding per note, what is wrong and where
    by: "agent:<your name>",
    // optional: point at it, in the page's CSS pixels
    marks: [{ kind: "box", x1: 610, y1: 300, x2: 720, y2: 380 }],
  }),
);
// saved.json is the note's file; its state holds chat id, camera, party cell, game time, errors ...
```

- One finding per note; write what you expected and what happened.
- Mark the spot when the shot alone doesn't make it obvious.
- Don't fix things yourself during the run; your report lists the note ids you filed.
- `window.__devchat.peek()` gives the frame and state without saving; `window.__devchat.list()` lists the notes.
