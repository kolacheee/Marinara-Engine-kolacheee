# t5 — cascade

Saved `t5.png` is the unmodified raw output from attempt 4 using the built-in image tool. Four attempts were made, reaching the requested limit. No resizing, palette snapping, cleanup, compositing, or other image postprocessing was performed. Only t5 was worked on.

**Status: best-effort result; it does not fully satisfy BRIEF3.md.**

## What matches

- Canvas is 1536×1024, with front / right-facing profile / back in the requested order and approximate guide placement.
- The three views show an adult woman with grey, very long, broad cascading waves, a side part, temple wave, outward-curling ends, green eyes and a small smile.
- Back hair forms a continuous mass and covers the neck. No obvious interior magenta holes are visible in the selected back view.
- No body, shoulders, clothes, props, ground or text was added. No obvious yellow guide-head areas remain.

## Remaining weaknesses

- Jaw alignment fails: the front skin reaches approximately y660, below the guide's front jaw boundary at y641. Side skin reaches approximately y658, below the specified y651 boundary. These are approximate color-based measurements supported by visual inspection; they are not exact semantic masks.
- The faces therefore do not preserve the guide geometry exactly. In particular, skin intrudes into the original neck-height region.
- All neck markers are obscured in the selected image, mostly by hair. Their exact preservation under occlusion cannot be verified. Front hair joins under the chin into a dark central mass, making the required two side cascades less distinct.
- The image is pixel-styled but does not obey an exact uniform 10×10 block grid. Some facial detail is finer, and edges/colors contain soft variation.
- The exact flat palette and background fail. The RGB image contains 45,580 distinct colors; only 6 pixels are exactly #FF00FF. The most frequent background-like color is #FB03F9. Hair and skin likewise contain many extra shades rather than only the specified four tones.
- The waves are broadly consistent across views, but exact lock-for-lock correspondence is not established.

## Attempts

1. `rejected/t5-attempt-1.png`: long cascade present, but chin too low, neck markers changed, softened/textured colors, and a small magenta hole near the bottom of back hair.
2. `rejected/t5-attempt-2.png`: still lowered chin/altered neck boundary and non-flat colors; small lower back-hair gaps.
3. `rejected/t5-attempt-3.png`: hair became too short and the back retained an exposed neck-shaped cutout; geometry and pixel precision still failed.
4. `t5.png`: selected for complete long cascading hair and a solid back mass. Still fails strict geometry, grid and palette requirements as documented above. No fifth attempt was made.

## Raw-file verification

`t5.png` was copied byte-for-byte from:
`/home/kolache/.codex/generated_images/01a2759f-6f75-7792-8fba-2c9afdff66f4/exec-928b52c2-cf9c-4f3d-9637-06bcb85ce75f.png`

SHA-256: `c6fa335d2c87006473b528de5c6acf74312497cda43c7d2871da9b67c9e953e1`

Exact prompts and input roles for all four attempts are recorded in `PROMPTS-t5.md`.
