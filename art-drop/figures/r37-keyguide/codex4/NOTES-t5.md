# t5 rerun notes

This is a rerun, specifically addressing the missing full-width FRONT under-chin shadow band and dark side outlines reported for `run1/out/t5.png`. Edited only original `codex3/t5.png`, using the built-in image tool with `style-ref-r26.png` attached as style-only reference on every attempt. Four attempts were made; the limit is reached.

## Saved result

`out/t5.png` replaces the previous output with a byte-for-byte copy of raw rerun attempt 4, 1536 x 1024. All four raw attempts are saved as `out/rejected/t5-rerun-attempt-1.png` through `t5-rerun-attempt-4.png`. Attempt 4 remains in that directory too because it fails strict acceptance criteria. No shrinking, palette snapping, cleanup, compositing, or image postprocessing was performed. Source and style-reference files were not edited.

## Visible result and selection

Attempt 4 shows a clearly darker skin band immediately under the FRONT chin, spanning the visible neck between dark side edges, with lighter skin lower down. The front and profile necks have visible dark boundaries on both sides. The fronts of attempts 2 and 3 had small skin-colored protrusions interrupting the intended side-edge treatment; attempt 4 handles this more convincingly. Attempt 1 is slightly closer in average protected-region color error but has a less emphatic front shadow treatment.

The visible olive placeholders are painted as skin. No obvious olive remains, no shoulders, collar, clothes or body were added, and both necks end in visually straight skin-colored bottoms without an obvious dark bottom stroke. The back view remains hair-covered. Positions and stub lengths look close to the source, but exact silhouette preservation is not established.

## Honest weaknesses

This is NOT fully compliant with BRIEF4. Every attempt changed protected head/hair pixels and background pixels. Attempt 4 improves the requested visible neck treatment but does not preserve the source pixel for pixel.

The dark side edges visually approximate the requested outline, but are not exact #24161f: the front-neck bounding rectangle (245,640,335,724) contains zero exact RGB (36,22,31) pixels. Uniform one-block outline thickness is not guaranteed. The four-tone skin and strict 10x10 grid requirements are also not met literally: the selected front interior rectangle (258,650,309,720) contains 1,007 distinct RGB colors. Fine color variations and softened edge pixels remain in the raw output. No cleanup was used to hide these failures.

## Read-only comparison

Compared raw RGB pixels with the source using Pillow, without modifying images. Protected half-open rectangles: front head (120,430,432,630), side head (580,430,875,630), and back view (1100,430,1408,800), totaling 235,360 pixels.

| Rerun attempt | Changed protected pixels | Pixels with any channel difference >20 | Mean absolute channel difference |
| --- | ---: | ---: | ---: |
| 1 | 235,315 | 12,572 | 5.4138 |
| 2 | 235,298 | 13,470 | 6.0863 |
| 3 | 235,290 | 15,444 | 7.2231 |
| 4, selected | 235,302 | 12,442 | 6.1396 |

All 614,400 pixels in the selected result's background-only top rectangle (0,0,1536,400) differ from the source. Visual similarity therefore does not imply preservation.

Exact prompts are recorded fresh in `out/PROMPTS-t5.md`. Stopped after four attempts as requested.
