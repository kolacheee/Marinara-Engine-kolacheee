# n7 — crest

Selected attempt: 3 of 4. Saved as `out/n7.png`, byte-for-byte identical to the built-in image tool's raw PNG. No resizing, palette snapping, cleanup, compositing or other image postprocessing was performed.

This is the best available attempt, **not a fully compliant result**. All four attempts have faults; generation stopped at the requested limit.

## Inputs and scope

- Read BRIEF5.md and BRIEF5-redo.md; worked on n7 only.
- Every generation edited head-guide-key3.png with style-ref-r26.png attached solely for style.
- No earlier design images in out/ were viewed or reused. Only the two input references and this run's n7 results were inspected.
- Exact prompts for all four calls are recorded in PROMPTS-n7.md.

## What the selected image achieves

- 1536x1024 canvas, three heads in front / right-facing side / back order, with large magenta margins.
- Grey crest with three prominent sweeping locks, short dark sides and back, green eyes, thick brows, and a closed smile.
- No body, shoulders, clothes, props, ground, labels or accessories. No visible yellow or olive placeholder regions remain.
- Neck sides are outlined and bottom edges are open. Lower neck regions have no deliberate dots or stubble.

## Remaining weaknesses

- Geometry is not locked to the guide. The front chin extends below the required y641 boundary; the side jaw also sits too low. The head silhouettes and neck positions drift.
- Approximate foreground spans at y700, using a near-magenta background threshold, are front x241..325 (85px; required x248..327, 80px), side x707..805 (99px; required x718..807, 90px), and back x1201..1292 (92px; required x1208..1287, 80px). These measurements include softened boundary pixels. The profile stub also ends too high compared with the guide's y731 bottom.
- The profile is right-facing but retains a somewhat three-quarter-looking eye/cheek treatment.
- The cropped dark hair has subtle tonal variation instead of one flat darker tone. Skin and neck also contain unwanted fine tonal variation. The profile jaw/neck junction has a small dark mark/extension and diagonal shading instead of the requested clean horizontal under-jaw band alone.
- Pixels look chunky but are not a strict uniform 10x10 grid; edges contain softened/subpixel transitions. The exact limited palette is not preserved: the raw RGB image contains 46,826 distinct colors. Only 152 of 1,572,864 pixels exactly match any listed allowed color. The most common background color is #FC03F9, not #FF00FF; the background is not mathematically flat.
- The crest is broad in front and side views, but the back silhouette appears narrower than the required 280px minimum. Lock placement is not perfectly consistent across the views.

## Rejected attempts retained

- `rejected/n7-attempt-1.png`: low chin, three-quarter-looking profile, geometry drift and softened pixels.
- `rejected/n7-attempt-2.png`: head/neck geometry drift, insufficiently broad crest, tonal variation in cropped hair.
- `rejected/n7-attempt-4.png`: pronounced horizontal neck bar, widened/shifted profile neck, remaining geometry and raster faults.

Attempt 3 was selected for its broader crest and less pronounced neck band than attempt 4. The raw output was retained despite the documented failures, as the four-attempt limit prevents further retries.
