# c2 — plaits

## Result

`out/c2.png` is the unmodified raw output of attempt 2 from the built-in image tool. Four attempts were made, each editing the original guide with r26 attached as style-only reference. No resizing, palette snapping, cleanup, compositing, or pixel edits were performed. The saved canvas is 1536×1024 RGB.

None of the four attempts fully met BRIEF5.md. Attempt 2 was selected as the closest overall result because its coarse rendering and sideways plaits are clearer. It is a best-effort deliverable, not a strict pass. All four outputs are retained as `out/rejected/c2-attempt-1.png` through `c2-attempt-4.png`, including the selected output because it also fails strict criteria.

## What matches visually

- Front, right-facing side, and back order; no body, shoulders, clothes, props, ground, or text.
- Child with grey hair, short sideways plaits, blue bows, green eyes, and a surprised mouth.
- Broad hair silhouettes, contiguous hair shapes, dark outlines, and painted skin necks; no obvious yellow or olive placeholder areas remain.

## Remaining weaknesses

- Face/jaw geometry is not preserved. The front chin is visually around y670–680, below the guide's y642 boundary; the side jaw is also too low. Skull/face placement and proportions drift.
- Neck geometry is not exact. Pixel inspection places all three lower edges around y727, rather than the guide's front/back y721 and side y731. Approximate lower-edge spans are front x233–324, side x713–804, back x1195–1287, instead of x248–327, x718–807, and x1208–1287. Front and back stubs are widened and shifted left. The displaced jaw also reduces their visible lengths.
- The palette is not exact: the raw PNG contains 55,463 distinct RGB colors; 1,572,739 of 1,572,864 pixels are outside the allowed literal palette. The dominant background color is #FC03FA, with variation, rather than a uniform #FF00FF. This was measured without modifying the image.
- Apparent pixel blocks are inconsistent and not locked to the guide's 10×10 grid. Some details are finer, and edges/shading contain intermediate colors and softness.
- Fringe reads as chunky pointed locks more than wisps. Plaits are very short, with limited clearly interwoven braid structure. Expression reads somewhat subdued, and mouth is more rectangular than a tiny round O.
- Front neck shadow is a narrow dark shape; back nape has an uneven edge. These are less clean and plain than requested.

## Attempt review

1. Rejected: lowered jaws and neck bottoms, fine rendering, geometry drift.
2. Selected as closest but still rejected against strict requirements: clearer coarse blocks and plaits; jaw/neck placement, grid, and palette failures remain.
3. Rejected: lowered jaws, finer details and softened pixel rendering.
4. Rejected: lowered jaws, inconsistent grid, and side extensions read more as tied tufts than clearly braided plaits.

Stopped at the four-attempt limit. Exact prompts are recorded in `out/PROMPTS-c2.md`.
