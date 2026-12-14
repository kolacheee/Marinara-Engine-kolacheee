# t1 — tucked

## Status: does not pass the brief

`t1.png` is the closest of four new raw image-tool attempts, saved at the requested 1536×1024 size. It is not a compliant production asset. The critical shoulder registration requirement remains unmet.

## Method

- Used the built-in image editing tool with `head-guide-key.png` as the original edit target and `style-ref-r26.png` attached as a style-only reference.
- Three attempts started from the original guide. The fourth corrected attempt 2 with the original guide supplied again as the geometry source and r26 supplied as style only.
- Copied the raw fourth output unchanged to `t1.png`. No resizing, palette snapping, compositing, or cleanup was performed.
- Prompts are recorded in `PROMPTS-t1.md`.
- New attempts are preserved as `rejected/t1-shoulder-retry-01.png` through `rejected/t1-shoulder-retry-04.png`. Existing rejected files were not overwritten. Design t2 and its files were not changed.

## Critical weaknesses

- Front and back shoulders remain about 5 image pixels too low. In the guide, the four top shoulder strips at x=178–217, 358–397, 1138–1177, and 1318–1357 start at y=632. In the selected output, a majority of yellow/olive pixels in each strip first appears at y=637. This measurement uses a broad yellow color threshold because the tool altered the colors.
- The yellow bodies were reconstructed, not preserved pixel-for-pixel. In rows 700–831 across the canvas, only 16 of 202,752 pixels exactly match the guide, including background pixels. Similar-looking shapes are not evidence of exact preservation.
- The short front and side necks are visually improved, but their exact endpoints and outlines are not reliably registered to the guide. The back nape is largely obscured by hair/ribbon and is not clearly resolved.
- The background is not exact flat #FF00FF: there are zero exact #FF00FF pixels. The top-left pixel is RGB (241,16,241).
- The result contains 58,823 distinct RGB colors rather than the specified small palette. Edges and color regions have softened/noisy variations; it does not meet the hard, uniform 10×10 block requirement.
- The grey bob, exposed ear, blue low tie, closed mouth and view order are recognizable, but the low tail is indistinct from the back ribbon. Hair width is not reliably at least 1.4× the original head width, and the face is softer/younger than the requested adult narrow-chin character.

## Retry outcomes

1. Rejected: shoulders lowered roughly 30 pixels, side view became three-quarter, hair too swept/wavy.
2. Rejected: front/back shoulders around y=641–642 rather than y=632; color and edge drift.
3. Rejected: shoulder line still displaced and yellow remained at the neck.
4. Closest raw result, also archived as rejected: shoulders around y=637; still fails exact geometry, palette, and pixel-grid constraints.

No attempt achieved all required invariants. `t1.png` is retained for review, not presented as a successful correction.
