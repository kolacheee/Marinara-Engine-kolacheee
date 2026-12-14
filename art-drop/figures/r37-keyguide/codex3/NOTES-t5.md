# t5 — cascade, round 2

**Status: fails strict acceptance. Four attempts were made, reaching the limit.**

The selected image `out/t5.png` is the unmodified raw output of attempt 3, chosen because jaw placement is closest to the requested limits. It is also retained in the rejected folder because it does not pass all requirements. No shrinking, palette snapping, cleanup, compositing or other image postprocessing was performed. Only t5 was worked on; `out/round1/t5.png` was not edited.

## Critical jaw and neck findings

- Front skin-like pixels reach y641, but the dark chin outline occupies approximately y642–647 at center x288. Thus the complete chin still extends about 6 pixels below the required y641 boundary. This is a failure, even though the skin itself no longer reaches 20–30 pixels below the boundary.
- Side chin skin reaches approximately y638 and its dark outline ends about y647 at x813, roughly 4 pixels above the required y651 line. It is not exactly aligned.
- Olive neck remains visibly exposed under front and side faces. However, the original marker pixels, dimensions and edges were not preserved exactly; the front outline intrudes into the original neck-height region.
- These measurements combine visual inspection with RGB sampling. Color thresholds are approximate, not semantic segmentation; the sampled outline columns directly demonstrate the boundary mismatch.
- Original face/head geometry is therefore not preserved exactly.

## Other matches and weaknesses

- Canvas is 1536×1024, with front, right-facing side and back in the requested order and approximate guide locations.
- Same general adult woman design: grey wavy hair, side part, heavy temple wave, green eyes, calm brows and small closed smile.
- Broad curls and highlight bands are present. Hair is shorter than requested: ends are around y790, rather than the intended mid-back cascade near y900.
- Front hair hangs on both sides; profile hair hangs behind the neck; back hair forms a continuous mass. No obvious interior magenta holes or shoulder-shaped cutouts in the selected back view.
- No body, shoulders, clothes, props, ground or text. No obvious yellow guide-head areas remain.
- Exact palette and perfectly flat background fail: 41,571 distinct RGB colors; only 7 pixels are exactly #FF00FF. Most common color is #FB03FA. Generated skin, hair and neck have extra shades and slight texture.
- Pixel styling is chunky, but the exact uniform 10×10 guide grid is not maintained. Facial details include finer units, and edges show softened transitions.
- Exact correspondence of hair locks between views is not established.

## Attempts

All four outputs are retained under `out/rejected/` because none passes the strict brief.

| Attempt | File | Main rejection findings |
| --- | --- | --- |
| 1 | `t5-r2-attempt-1.png` | Front skin to y645, center chin outline to about y655; side skin-like pixels to y655. Neck altered; exact palette/grid fail. |
| 2 | `t5-r2-attempt-2.png` | Front skin to y657 and outline lower still. Neck altered; exact palette/grid fail. |
| 3 | `t5-r2-attempt-3.png` | Selected best effort for jaw priority; front outline about 6px too low, side about 4px too high. Hair too short; neck/palette/grid fail. |
| 4 | `t5-r2-attempt-4.png` | Front skin to y645, center outline to about y655; side skin-like pixels to y656. Neck altered; exact palette/grid fail. |

## Raw-file verification

Selected source:
`/home/kolache/.codex/generated_images/01a275a4-207c-7ac2-b9cf-59392170e663/exec-64cf7bd9-4e8a-45d0-ba84-a0e03402ee48.png`

Source and `out/t5.png` have identical SHA-256:
`424389815f08573da89b497f0866a755f4ba2ccc06f601085c885ca726255c3a`

The protected `out/round1/t5.png` still has SHA-256:
`c6fa335d2c87006473b528de5c6acf74312497cda43c7d2871da9b67c9e953e1`

Exact prompts and input roles for this run are in `PROMPTS-t5.md`.
