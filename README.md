# Docs backup before the stale-text PRs (2026-12-29)

Copies of every file touched by Pasta-Devs/Marinara-Engine PRs #12020 and #12021 (staging)
and #12022 and #12023 (docs-i18n translations), taken before any of them merged.

- staging/   : files at staging 0ba99e091969f23a1a62f32173ccf39ef561b0ca
- docs-i18n/ : files at docs-i18n cd9db1dd422f1d287c13b226853924506ec092fd
- files-<PR>.txt : the files each PR touches
- pr-12020.diff, pr-12021.diff, pr-12022.diff : what each PR changes (GitHub would not serve #12023's diff, it has 1119 files)

To restore a file: copy it from here, or `git show 0ba99e091969f23a1a62f32173ccf39ef561b0ca:<path>` / `git show cd9db1dd422f1d287c13b226853924506ec092fd:<path>` in an Engine clone.

**Before restoring (owner, 2026-12-29):** when the Overworld is ready to go upstream, first check that each statement here is still true of the code being shipped. Restore only what still holds.
