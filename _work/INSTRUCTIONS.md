# Translation job: Library side on phones (2 changed UI strings, 2 guides)

The English source is the Engine commit in `_work/english-source-commit.txt` (18093b532, fork branch `claude/project-thread-8l8hxb`). The packs' previous source was 45a6728bd.

## UI strings
`_work/ui-missing.en.json` is empty. `_work/ui-changed.en.json` lists 2 EXISTING keys whose English changed (old and new English given): the "Library side" setting now also works on phones and upright tablets. Replace each of the 11 UI packs' translation (ar, de, es, fr, hi, ja, ko, pl, pt-BR, ru, zh-Hans) with a translation of the new English, keeping each pack's existing words for Library, Chats and sidebar. Follow `glossaries/`. Check with `node scripts/ui-i18n/validate-packs.mjs /home/kolache/Documents/GitHub/marinara-wt/en-src/packages/client/src/localization/locales/en.json --write-manifest` (en-src at the English source commit). Every pack must stay at 100%.

## Docs
Update all ten doc packs (de, es, fr, hi, ja, ko, pl, pt-br, ru, zh-hans) for the 2 guides in `_work/docs.txt` (welcome: top bar order is now Docs, Chat settings, Library, and the phone Library button/slide side follows Library side; appearance-settings: the Library side bullet now covers phones and upright tablets, and Chat settings stays on the right).
For each guide the English diff is `_work/diffs/<path with / as _>.diff` and the full new English is `_work/en-new/<path>`. Translate only the changed parts and keep the rest. Bold UI labels must match each pack's UI strings. Code blocks, paths, URLs, link targets, `<a id>` anchors and `#fragments` stay byte-identical. Follow `glossaries/glossary-<lang>.md`. Update the doc manifests to the English source commit.

## If Codex runs out of usage
Stop right away. Do NOT finish the remaining translations any other way. Say which keys and guides are left.
