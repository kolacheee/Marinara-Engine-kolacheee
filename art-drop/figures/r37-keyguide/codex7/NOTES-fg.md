# fg — Attempt 2 notes

Exactly ONE built-in image-tool edit call was made in this run. Both briefs were read in full; only fg was requested. `head-guide-key3.png` was the edit target and `style-ref-r26.png` the style-only reference. The exact submitted prompt is appended under `Attempt 2` in `PROMPTS-fg.md`.

`fg.png` is the raw generated PNG, copied byte-for-byte from the tool output; byte equality was verified. Its canvas is 1536 × 1024. No resizing, palette snapping, cleanup, or other image modification was performed. Read-only pixel measurements were used for this review. No retry was made.

## Priority corrections

- The green iris regions are now approximately two blocks tall as well as two blocks wide. Using a broad green-color threshold, the front left iris spans x=248–267, y=561–582 (20 × 22 pixels), the front right x=308–327, y=561–582 (20 × 22), and the profile x=807–827, y=561–582 (21 × 22). These are bounding boxes of green-colored pixels, not proof of solid, exact-color 10 × 10 grid blocks. Pupils interrupt their interiors. This improves the previously rejected one-row irises.
- The front white/green eye interiors measure approximately 29 × 22 pixels each. The surrounding lash/outline construction extends farther, so a strict 30-pixel maximum for the complete eye is not established.
- The front brows look level, roughly one block thick, and substantially matched, but they are NOT exact mirror images. A dark-pixel mask in the brow regions has 37 differing pixels when reflected around the x=288 center boundary. Edge softness and neighboring outline pixels affect this measurement. Their shapes and thickness are not perfectly uniform, so the exact mirrored-brow requirement remains unmet.

## What worked

- Front, right-facing profile, and back appear in the intended order, near the guide locations and sizes.
- Completely bald and clean-shaven; no body, shoulders, clothes, props, ground or text.
- Face tapers toward a firm chin; small ears do not visibly extend past the guide's ears.
- The back has no facial features. No obvious yellow or olive placeholder regions remain.

## Remaining weaknesses and brief violations

- Exact palette compliance fails: 32,220 unique RGB colors, with 1,572,810 of 1,572,864 pixels outside the allowed palette. The dominant background is RGB (252, 3, 250), not #FF00FF. There are zero exact #20c040 pixels. Thus the irises meet the approximate size target, but not the pure-green requirement.
- Clusters contain texture, softened edges and intermediate colors rather than flat, uniform hard-edged 10 × 10 blocks. The skull highlight also has extra tonal variation.
- Silhouettes drift slightly. With a broad magenta-background threshold, the guide and output sprite bounding boxes (exclusive right/bottom coordinates) are:

  | View | Guide | Output |
  | --- | --- | --- |
  | Front | (188, 462)–(388, 722) | (189, 463)–(385, 720) |
  | Side | (678, 462)–(878, 732) | (678, 463)–(874, 730) |
  | Back | (1148, 462)–(1348, 722) | (1150, 463)–(1346, 720) |

  These are approximate full-sprite bounds, not exact contour comparisons. Tops shift down about one pixel, bottom edges end about two pixels too high, and widths change slightly.
- The front chin/outline visibly descends about one block below the original head/neck junction around y=642. Exact jaw-boundary preservation fails.
- The front nose shading is asymmetric and drifts right of the center line. Exact face symmetry is not achieved.
- The mouth reads as a broader, fairly symmetric smile rather than fg's slight one-sided relaxed smile. The expression is somewhat youthful.
- The neck shading has multiple stepped patches, especially in profile, rather than a simple plain neck with a clean under-jaw shadow band. Exact neck geometry and skin-only straight lower edges are not fully preserved.

This is the requested raw single-attempt deliverable, not a fully compliant production sprite. It remains at `out/fg.png` for review; the explicit one-attempt/no-cleanup instruction was followed despite the remaining defects.

## Reviewer check (accepted on attempt 2 of 4)
- Head size vs yellow guide: bounding box +7..+10 px on each side, +9 px on top (one block = outline). Lower-face rows 6-9 px outside the yellow, jaw narrows to the chin.
- Irises 20x21 px in both eyes, symmetric. Brows one block thick in front and side.
- Weaknesses: the nose mark sits a little left of the centre line; a couple of stray dark-pink pixels beside the lower cheeks; chin reads slightly above the jaw line (about 8 px).
- Attempt 1 rejected: irises only one block tall, brows different from each other.
