import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// The Import character window (new layout) shows the drop zone first; its six power options (Link, Card tags, Regex
// scripts, Lorebooks, Description, Import tags) wait behind a "More options" disclosure that starts closed and is
// remembered once opened (owner's call on the QC panel 7 board, p1-06).
const source = readFileSync(
  new URL("../../../packages/client/src/components/modals/ImportCharacterModal.tsx", import.meta.url),
  "utf8",
);
const en = JSON.parse(
  readFileSync(new URL("../../../packages/client/src/localization/locales/en.json", import.meta.url), "utf8"),
) as Record<string, string>;

const drop = source.indexOf('className={cn("ov-imp__drop"');
const toggle = source.indexOf('aria-controls="import-more-options"');
const panelStart = source.indexOf('<div id="import-more-options" className="ov-imp__moreopts" hidden={!moreOptions}>');
const panelEnd = source.indexOf(") : (", panelStart);
assert.ok(drop > 0 && drop < toggle && toggle < panelStart, "drop zone, then More options, then the options");
const panel = source.slice(panelStart, panelEnd);
for (const option of [
  'htmlFor="import-card-link"',
  "importcharactermodal.ovCardTags",
  "importcharactermodal.ovRegexScripts",
  "importcharactermodal.ovLorebooks",
  "importcharactermodal.splitDescriptionIntoFields",
  "<ImportTagChecks",
]) {
  assert.ok(panel.includes(option), `${option} sits under More options`);
}
assert.match(source, /useState\(readImportMoreOptions\)/, "the open state is read from storage");
assert.match(source, /localStorage\.getItem\(IMPORT_MORE_OPTIONS_KEY\) === "1"/, "closed until it was opened");
assert.match(source, /writeImportMoreOptions\(next\)/, "opening or closing is remembered");
assert.equal(en["ui.modals.importcharactermodal.moreOptions"], "More options");

console.log("import-character-more-options: ok");
