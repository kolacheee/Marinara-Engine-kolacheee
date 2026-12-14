# hj — Attempt 1

Exactly one built-in image-tool edit attempt was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as style-only reference. The exact submitted prompt is in `PROMPTS-hj.md` under `Attempt 1`.

`hj.png` is the raw tool output copied byte-for-byte, verified by SHA-256 comparison. It is 1536 × 1024. No resizing, palette snapping, recoloring, cleanup, compositing or other image processing was applied. Read-only inspection used Pillow.

## What reads successfully

- Three views remain in front / right-facing side / back order.
- The hairstyle reads as a huge round mass of spiral curls, with a broad blue band visible at the front and side.
- Curls cover the ears and meet the cheeks without obvious magenta gaps against the head. The back skull is covered.
- No facial features, body, shoulders, clothes, text or props were added. Hair stays within the canvas and well above y=960.

## Honest weaknesses

- **Not strictly compliant with the briefs.** The background is no longer flat #FF00FF: the most frequent RGB value is (252, 3, 250), with many nearby variations.
- The output contains **60,815 distinct RGB colors**, so the required four hair greys, three accessory blues and outline color are not enforced. The hair, band and background show tonal noise and softened transitions.
- Pixel clusters look approximately chunky but are not clean, uniform 10 × 10 blocks on the guide grid. Edges and internal shading are softened, with finer detail and anti-aliasing-like color variation.
- Exposed yellow and olive dummy pixels were repainted. Two exposed neck samples changed at every pixel: front sample (258,672)–(308,712), 2,000/2,000 pixels; side sample (748,672)–(788,712), 1,600/1,600 pixels. The original dummy already contained several yellow/olive tones; the prompt requested preservation, but the result did not preserve them.
- The side dummy appears shifted right relative to the guide, and head/neck contours are not faithfully locked. Matching canvas dimensions does not imply matching dummy placement.
- Curl motifs are large, repetitive spiral discs; they read more as broad individual coils than a particularly tight, dense curl texture. Front and side silhouettes are less evenly round than the back.
- The band is hidden in the back view, so its wraparound construction cannot be fully checked. A strip of olive neck remains visible below the back hair mass.

The requested one-attempt limit overrode the briefs' retry instruction. This imperfect attempt is retained at the requested `out/hj.png` path; no retry or repaired version was created.

## Reviewer check (accepted on attempt 1 of 4)
- Curls touch the dummy all round: no magenta pixels within one block of the yellow in any view. Nothing below y=960 (lowest hair y~732).
- Weaknesses: the dummy yellow carries faint soft highlights (not perfectly flat); the curl spirals are repetitive; the band sits a little high in the side view.
