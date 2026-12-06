# Translation job: Tracker Panel redesign (34 new UI strings, 1 guide)

The English source is the Engine commit in `_work/english-source-commit.txt` (eaf39471e, fork branch `claude/project-thread-2pgsk6` / `ui/kolacheee`). The packs' previous source was 18093b532.

## UI strings
`_work/ui-missing.en.json` lists 34 NEW keys (`ui.trackerPanel.header.*` and `ui.trackerPanel.slim.*`): the Tracker Panel's new header (Edit trackers, Display options menu, edit-mode switch Hide/Lock/Add/Delete with hints and Done, the Trackers tab on the panel's edge) and the slim rail shown when the panel is very narrow. `_work/ui-changed.en.json` is empty. Add a translation of each key to all 11 UI packs (ar, de, es, fr, hi, ja, ko, pl, pt-BR, ru, zh-Hans), keeping each pack's existing words for Tracker Panel, trackers, Hide, Lock, Add, Delete, Done, Compact/Standard/Expanded, Bars/Gauges and Left/Right. Keep `{{name}}` and `{{count}}` placeholders exactly. Labels are short: button and menu text must stay short enough for a narrow panel. Follow `glossaries/`. Check with `node scripts/ui-i18n/validate-packs.mjs /home/kolache/Documents/GitHub/marinara-wt/en-src/packages/client/src/localization/locales/en.json --write-manifest` (en-src at the English source commit). Every pack must stay at 100%.

## Docs
Update all ten doc packs (de, es, fr, hi, ja, ko, pl, pt-br, ru, zh-hans) for the guide in `_work/docs.txt` (roleplay/hud-and-trackers: the Tracker Panel header buttons, the Trackers tab, the slim column of tiles on narrow windows, the new "Display options" section, and the rewritten "Customize tracker fields" steps for Edit trackers / Done / Hide / Lock / Add / Delete).
The English diff is `_work/diffs/<path with / as _>.diff` and the full new English is `_work/en-new/<path>`. Translate only the changed parts and keep the rest. Bold UI labels must match each pack's UI strings. Code blocks, paths, URLs, link targets, `<a id>` anchors and `#fragments` stay byte-identical. Follow `glossaries/glossary-<lang>.md`. Update the doc manifests to the English source commit.

## If Codex runs out of usage
Stop right away. Do NOT finish the remaining translations any other way. Say which keys and guides are left.
