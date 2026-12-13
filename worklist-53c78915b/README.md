Work list for catching the packs up to ui/kolacheee 53c78915b.

- missing.json: 130 UI keys missing from every ui/<locale>.json (English value).
- changed.json: 194 UI keys whose English changed since 9b47dbbf4 (old and new English); re-translate the new value.
- removed.json: 29 UI keys removed from en.json since 9b47dbbf4; drop them from the packs.
- guides.txt: 88 guides under docs/ changed between 9b47dbbf4 (the packs' sourceCommit) and 53c78915b; re-sync each language's copy with the English at 53c78915b.

Delete this folder in the commit that finishes the work.
