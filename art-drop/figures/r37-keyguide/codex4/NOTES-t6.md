# t6 edit notes

Read and applied BRIEF4.md to `codex3/t6.png` only. Used the built-in image editing tool with `style-ref-r26.png` attached as style-only reference on every attempt. Stopped at the four-attempt limit.

## Saved result

`out/t6.png` is an unchanged byte-for-byte copy of raw attempt 2, chosen for the closest overall neck bounds and readable profile shading. It is 1536×1024. No resizing, palette snapping, compositing, cleanup, or other image postprocessing was performed. The source and style reference were not modified.

**This is a best-effort result, not a fully compliant result.** All four attempts failed strict pixel preservation. All four raw outputs remain in `out/rejected/t6-attempt1.png` through `t6-attempt4.png`; attempt 2 is retained there too because it also fails the brief.

## Appearance and weaknesses

- All three visible stubs are painted as skin with upper shadows, lighter lower areas, and dark lateral outlines. No shoulders, collar, clothing, body, or bottom outline is visible.
- The heads look similar but are not pixel-identical. Direct RGB comparison finds 1,572,690 changed pixels across the selected canvas. Head-only crop comparisons also confirm changes outside the necks. These counts include subtle color changes, not just geometric changes.
- The magenta background changed. For example, pixel (0,0) changed from RGB (243,17,240) to (241,19,241).
- Neck geometry drifts by several pixels. Approximate foreground bounds below y670, measured using green <150 and blue <180, are listed below. Coordinates are inclusive; threshold measurements may be sensitive to edge color variation.
- Four exact skin colors and a strict hard 10×10 grid were not achieved. A 50×35 patch within the selected front neck contains 270 distinct RGB colors. Exact #24161f lateral outlines are not guaranteed.
- No obvious olive stub remains visually. A broad olive-like color test still detects pixels, but that test also overlaps other dark warm colors and does not establish that all are residual placeholder pixels. Exact absence of all forbidden colors cannot be certified.

## Lower-neck bounds

| Image | Front x-range / bottom y | Side x-range / bottom y | Back x-range / bottom y |
|---|---|---|---|
| Source | 248–327 / 720 | 718–806 / 730 | 1208–1287 / 720 |
| Attempt 1 | 247–328 / 723 | 718–805 / 727 | 1206–1287 / 724 |
| Attempt 2, selected | 247–327 / 721 | 718–806 / 728 | 1208–1287 / 723 |
| Attempt 3 | 248–328 / 723 | 718–807 / 725 | 1207–1287 / 723 |
| Attempt 4 | 248–328 / 721 | 715–806 / 731 | 1207–1287 / 721 |

Attempts were rejected for changes outside the necks and incorrect neck bounds. The four-attempt cap prevented further retries. Exact prompts are recorded in `out/PROMPTS-t6.md`.
