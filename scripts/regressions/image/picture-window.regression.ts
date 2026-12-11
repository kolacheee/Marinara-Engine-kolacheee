// The one Create with AI window (panel 7 p10-05): every card picture is a Type of one window, Expressions only where
// the Sprites tab can take the hand-over, an item's outfit or a book's cover alone; one remembered connection for
// every Type (switching Type to Background used to reset it); and the "picture n of N" line a sheet drawn one sticker
// or face at a time reads from the server.
import assert from "node:assert/strict";
import {
  CARD_PICTURE_KINDS,
  newPictureProgressId,
  offeredPictureKinds,
  PICTURE_KIND_JOB_KEY,
  readRememberedPictureConnection,
  rememberPictureConnection,
} from "../../../packages/client/src/lib/picture-kinds.js";
import {
  clearPictureProgress,
  getPictureProgress,
  isPictureProgressId,
  setPictureProgress,
} from "../../../packages/server/src/services/image/picture-progress.js";

// ── Types ──
assert.deepEqual(
  offeredPictureKinds({ cardKinds: true, canHandOffExpressions: true, fixedKind: "avatar" }),
  ["avatar", "character-sheet", "expressions", "background", "sticker-sheet", "emoji-sheet"],
  "a saved card offers every Type, avatar first",
);
assert.ok(
  !offeredPictureKinds({ cardKinds: true, canHandOffExpressions: false, fixedKind: "avatar" }).includes("expressions"),
  "no Expressions without a Sprites tab to hand over to",
);
assert.deepEqual(offeredPictureKinds({ cardKinds: false, canHandOffExpressions: false, fixedKind: "outfit" }), [
  "outfit",
]);
assert.deepEqual(offeredPictureKinds({ cardKinds: false, canHandOffExpressions: false, fixedKind: "cover" }), [
  "cover",
]);
// The picker names the Type being made, not "Avatar images" for a sheet.
assert.equal(PICTURE_KIND_JOB_KEY.avatar, "connections.picker.job.avatarImages");
assert.notEqual(PICTURE_KIND_JOB_KEY["character-sheet"], PICTURE_KIND_JOB_KEY.avatar);
assert.equal(PICTURE_KIND_JOB_KEY.expressions, "connections.picker.job.sprites");
assert.equal(new Set(CARD_PICTURE_KINDS).size, CARD_PICTURE_KINDS.length);

// ── One remembered connection ──
const store = new Map<string, string>();
(globalThis as { localStorage?: unknown }).localStorage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => void store.set(key, value),
  removeItem: (key: string) => void store.delete(key),
};
// Before the one window each kind kept its own; that is still read until something shared is stored.
store.set("image-generator-connection:background", "novelai");
assert.equal(readRememberedPictureConnection("background"), "novelai");
assert.equal(readRememberedPictureConnection("avatar"), null);
rememberPictureConnection("gpt-image");
for (const kind of CARD_PICTURE_KINDS) {
  assert.equal(readRememberedPictureConnection(kind), "gpt-image", `${kind} starts on the connection last picked`);
}
assert.equal(readRememberedPictureConnection(), "gpt-image", "the sprite page reads the same one");
rememberPictureConnection(null);
assert.equal(readRememberedPictureConnection("avatar"), null);

// ── Progress ──
const id = newPictureProgressId();
assert.ok(isPictureProgressId(id), id);
assert.notEqual(id, newPictureProgressId());
assert.equal(getPictureProgress(id), null, "nothing until the server starts a picture");
setPictureProgress(id, 2, 6);
assert.deepEqual(getPictureProgress(id), { current: 2, total: 6 });
setPictureProgress(id, 3, 6);
assert.deepEqual(getPictureProgress(id), { current: 3, total: 6 });
clearPictureProgress(id);
assert.equal(getPictureProgress(id), null, "cleared when the request ends");
// A missing or malformed id is ignored: requests from older clients send none.
setPictureProgress(undefined, 1, 4);
setPictureProgress("../x", 1, 4);
assert.equal(getPictureProgress("../x"), null);
assert.equal(isPictureProgressId("a".repeat(65)), false);
// The server holds a bounded number of entries.
for (let index = 0; index < 250; index += 1) setPictureProgress(`bulk${index}`, 1, 2);
assert.equal(getPictureProgress("bulk0"), null, "the oldest go past the cap");
assert.deepEqual(getPictureProgress("bulk249"), { current: 1, total: 2 });

console.log("picture-window regression passed");
