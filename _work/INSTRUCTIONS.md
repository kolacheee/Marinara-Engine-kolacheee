# Translation job: catch-up to ui/kolacheee 57b01f266 (115 new UI strings, 7 changed UI strings, 22 guides)

The English source is the Engine commit in `_work/english-source-commit.txt` (ui/kolacheee). The packs' previous source was fe173f23f.

## UI strings
Work in each UI pack in `ui/` (ar, de, es, fr, hi, ja, ko, pl, pt-BR, ru, zh-Hans).

- `_work/ui-missing.en.json`: 115 NEW keys, add them to every pack that lacks them (chat list switches and message counts, "This device only" scope tags, sidebar resize, Prompt Preset picker, agent character fields, gallery clips, …). When a key's meaning is unclear, look at where it is used in the Engine source at /home/kolache/Documents/GitHub/marinara-wt/en-src (checked out at the English source commit; `grep -rn "<key>" packages/client/src`).
- `_work/ui-changed.en.json`: 7 EXISTING keys whose English changed (old and new English given). Replace each pack's translation with a translation of the new English.
- Keep every `{{placeholder}}`, `**bold**` marker, `⋯`, `›`, `→`, keyboard names (Ctrl, Enter, …) and literal commands exactly. Plural keys (`_one`, `_other`, …) follow each language's plural rules like the pack's existing plural keys. Reuse each pack's existing translation for UI names that already exist. Follow `glossaries/` and the tone of nearby keys. Keep keys sorted as they already are. Do not remove stale keys.
- Check with `node scripts/ui-i18n/validate-packs.mjs /home/kolache/Documents/GitHub/marinara-wt/en-src/packages/client/src/localization/locales/en.json`. Every pack must reach 100%.

## Docs
Update all ten doc packs (de, es, fr, hi, ja, ko, pl, pt-br, ru, zh-hans) for the guides listed in `_work/docs.txt`.
For each guide the English diff is `_work/diffs/<path with / as _>.diff` and the full new English is `_work/en-new/<path>`. Translate only the changed parts and keep the rest of each translated file as it is. Bold UI labels must match each pack's translation of the UI strings (for example the new Settings → Appearance → Layout switches "Show when chats were last used" and "Show message counts", and the chat row ⋯ menu). Code blocks, paths, URLs, link targets, `<a id>` anchors and `#fragments` stay byte-identical to English. Follow `glossaries/glossary-<lang>.md`.

## If Codex runs out of usage
Stop right away. Do NOT finish the remaining translations any other way. Say which keys and guides are left.
