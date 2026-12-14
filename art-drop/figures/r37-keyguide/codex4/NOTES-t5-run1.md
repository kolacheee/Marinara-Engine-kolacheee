# t5 edit notes

Edited only `codex3/t5.png`, using the built-in image tool with `style-ref-r26.png` attached as a style-only reference on every call. Used all four permitted attempts. Both source files are unchanged.

## Saved result

`out/t5.png` is a byte-for-byte copy of raw attempt 2, at 1536 × 1024. No resizing, palette snapping, compositing, cleanup, or other image postprocessing was performed. All four raw attempts are retained as `out/rejected/t5-attempt-1.png` through `t5-attempt-4.png`. Attempt 2 is included there as well because it fails the strict acceptance criteria despite being the selected deliverable.

## Result and weaknesses

The visible olive stubs have been painted with skin, with dark shadows beneath the chin/jaw and lighter skin below. Their overall placement and length look close to the source, with straight bottom edges. No obvious olive placeholder remains. No shoulders, collar, clothes or body were added. The back view remains visually hair-covered.

This is NOT a fully compliant result: the image tool changed pixels outside the necks in every attempt, including the faces, hair and magenta background. Exact stub silhouettes, exact #24161f side outlines, a strictly four-color skin palette, and a uniform 10 × 10 grid are not achieved or verified. The selected front neck interior alone contains 912 distinct RGB colors in the rectangle x=258..308, y=650..719, so the four-tone requirement is not literally met. Fine color variation and edge resampling remain in the raw image.

Attempt 2 was selected for its relatively close head/hair appearance and absence of an obvious dark bottom stroke. Attempt 1 has greater head/hair drift. Attempt 3 offers no clear preservation improvement. Attempt 4 has lower aggregate comparison error but introduces a visible thin dark bottom edge, contrary to the brief.

## Read-only comparison

Compared RGB pixels against the original using Pillow; no comparison operation modified any image. The protected comparison regions, expressed as half-open rectangles, were front head `(120,430,432,630)`, side head `(580,430,875,630)`, and back view `(1100,430,1408,800)`, totaling 235,360 pixels and excluding the exposed neck stubs.

| Attempt | Changed protected pixels | Pixels with any channel difference >20 | Mean absolute channel difference |
| --- | ---: | ---: | ---: |
| 1 | 235,337 | 20,559 | 10.0377 |
| 2, selected | 235,316 | 12,094 | 6.6678 |
| 3 | 235,308 | 14,230 | 6.7265 |
| 4 | 235,261 | 11,207 | 5.3992 |

For attempt 2, all 614,400 pixels in the background-only top rectangle `(0,0,1536,400)` differ from the original, although none differs by more than 20 in any channel. Thus visual similarity must not be mistaken for pixel preservation.

Stopped at the four-attempt limit. Exact prompts are recorded in `out/PROMPTS-t5.md`.
