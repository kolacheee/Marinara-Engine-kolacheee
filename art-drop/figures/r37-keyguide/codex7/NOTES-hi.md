# hi — wreath — Attempt 1

Exactly one built-in image-tool edit attempt was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as the style-only reference. Both briefs were read in full. Only design hi was requested. The exact submitted prompt is in `PROMPTS-hi.md` under `Attempt 1`.

`hi.png` is the raw tool output, copied byte for byte. No resizing, palette snapping, cleanup, recoloring or other image processing was performed. Output dimensions are 1536 × 1024. SHA-256: `2be73379c40bdf61c4001c98bd87ade9e467dd77cc52b20b4dbaa884c3358ed2`.

## What worked visually

- The views remain front, right-facing side and back, in approximately the guide's positions and scale.
- The design reads as a thick braided wreath with combed hair underneath, a small rear braided coil, two front wisps and one visible near-side wisp in profile.
- The back skull appears fully covered. No obvious yellow holes appear above the hairline, and the hair mass has no conspicuous magenta gaps.
- No body, shoulders, clothes, props, facial features, labels or accessories were added. Hair stays comfortably above y=960.

## Weaknesses / failed requirements

- **The exposed dummy was repainted.** The yellow face areas and olive necks have altered shading and texture. All 4,200 pixels in the sampled front face rectangle (248,552)–(318,612) differ from the source. All pixels differ in three uncovered neck samples as well: front 2,400/2,400, side 2,000/2,000 and back 2,400/2,400. Exact uncovered-pixel preservation failed.
- **The background is not flat #FF00FF.** It contains many near-magenta values and subtle texture; its most frequent RGB value is (252,3,250).
- **The palette is not exact.** The RGB output contains 51,860 distinct colors across the image. Hair looks roughly grey but includes numerous intermediate shades instead of only the prescribed four hair tones and outline color.
- **Pixel-grid discipline failed.** Although the silhouette has chunky steps, the hair contains softened edges, fine texture and small shading details. It is not uniformly composed of clean 10×10 blocks, and outline thickness varies.
- **Ear preservation failed along with dummy preservation.** Ears are visibly exposed, but the yellow ear shapes and shading are redrawn, especially the prominent profile ear. They cannot be treated as untouched guide pixels.
- Overall placement and scale look close, but exact head registration and silhouette preservation are not certified; the front exposed face reads narrower after the hair and wisps are added.
- The rear coil is recognizable but dense and rosette-like; the interwoven braid structure is less clear there than across the front wreath. The back base has finer streaks than the requested broad, flat combed clusters.

The source guide itself already contains yellow/olive shading despite the brief's description of flat colors. The prompt explicitly prioritized preserving those existing source pixels, rather than flattening them. The output nevertheless changed them.

## Disposition

This is not a strict production-ready pass against the briefs. The sole raw result remains at `out/hi.png` as requested, with an identical rejected-attempt copy at `out/rejected/hi-attempt-1.png`. No second attempt was made because the user's explicit one-attempt limit overrides the brief's retry instruction.

## Reviewer check (accepted on attempt 1 of 4)
- Braid wreath reads in all three views, back skull covered, back coil present, ears free, nothing below y=960.
- Weaknesses: the exposed yellow/olive dummy carries faint shading rather than being perfectly flat; the two wisps are one-block lines that may vanish at game size; the back coil sits low, near the nape.
