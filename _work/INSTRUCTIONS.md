# Translation job: Library side + logo Home (3 new UI strings, 3 guides)

The English source is the Engine commit in `_work/english-source-commit.txt` (45a6728bd, fork branch `claude/project-thread-8l8hxb`, which will be shipped to ui/kolacheee as is). The packs' previous source was 57b01f266.

## UI strings
Work in each UI pack in `ui/` (ar, de, es, fr, hi, ja, ko, pl, pt-BR, ru, zh-Hans).

- `_work/ui-missing.en.json`: 3 NEW keys for the new Settings → Appearance → Layout control "Library side" (docks the Chats and Library sidebar on the right or left on a computer). Its two choices reuse the existing keys `settings.controls.roleplayChatPosition.left` / `.right`, so the label must read naturally next to those. Add the keys to every pack. Source: /home/kolache/Documents/GitHub/marinara-wt/en-src (check it out at the English source commit; `grep -rn "<key>" packages/client/src`).
- `_work/ui-changed.en.json`: no changed keys this time.
- Keep `{{placeholders}}`, keyboard names and UI names as in the rest of each pack. Reuse each pack's existing words for "Library", "Chats" and "sidebar". Follow `glossaries/`. Keep keys sorted as they already are.
- Check with `node scripts/ui-i18n/validate-packs.mjs /home/kolache/Documents/GitHub/marinara-wt/en-src/packages/client/src/localization/locales/en.json --write-manifest`. Every pack must reach 100%.

## Docs
Update all ten doc packs (de, es, fr, hi, ja, ko, pl, pt-br, ru, zh-hans) for the 3 guides in `_work/docs.txt` (welcome: the logo is now Home and there is no Home tab; tabs-and-drafts: same; appearance-settings: new "Library side" bullet).
For each guide the English diff is `_work/diffs/<path with / as _>.diff` and the full new English is `_work/en-new/<path>`. Translate only the changed parts and keep the rest of each translated file as it is. Bold UI labels must match each pack's translation of the UI strings. Code blocks, paths, URLs, link targets, `<a id>` anchors and `#fragments` stay byte-identical to English. Follow `glossaries/glossary-<lang>.md`. Update the doc manifests to the English source commit as in earlier rounds.

## If Codex runs out of usage
Stop right away. Do NOT finish the remaining translations any other way. Say which keys and guides are left.
