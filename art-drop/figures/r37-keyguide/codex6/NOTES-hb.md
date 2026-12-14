# hb — Attempt 1 notes

Exactly one built-in image-tool edit attempt was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as the style-only reference. Only hairstyle hb (rope) was requested. The exact prompt is recorded in `PROMPTS-hb.md` under `Attempt 1`.

## Raw deliverable

`hb.png` is the unmodified tool output, copied byte-for-byte and verified identical to the generated file. It is 1536 × 1024. No resizing, palette snapping, cleanup, compositing or other image processing was applied. Inspection used read-only pixel measurements.

## What works

- The sheet retains the front / right-facing side / back order and broadly similar dummy placement.
- The design reads as pulled-back grey hair with one thick braid, a blue band near the end and a tapered outlined tassel.
- The back skull is covered; the braid is continuous and extends below the neck. Tips appear above y=960.
- No body, shoulders, clothing, ground, labels, eyes or mouth were introduced.

## Weaknesses and failures against the brief

- **Source pixels were not preserved.** Exposed yellow faces and olive necks have been repainted/textured. All 4,200 pixels in the sampled front face rectangle (260,550)–(320,620), all 2,000 pixels in the front neck rectangle (260,670)–(310,710), and all 1,600 pixels in the side neck rectangle (750,670)–(790,710) differ from the guide. The original guide itself contains multiple yellow/olive shades; this does not excuse the output changing them.
- **Background and palette are incorrect.** The background looks magenta but is not flat #FF00FF. Its most frequent color is #FC04FA. The image contains 56,324 distinct RGB colors rather than the specified limited palette; 1,572,853 of 1,572,864 pixels fall outside the union of original guide colors and authorized hair/accessory colors.
- **The 10×10 grid and crisp edges are not faithfully maintained.** There is fine color variation, softened edge detail and uneven apparent block sizes. The hair reads as pixel-styled art rather than exact uniform blocks; the outline is not consistently one art pixel thick.
- **The side ear appears redrawn and enlarged into a more explicit yellow ear shape.** Exposed ears were meant to remain the original guide pixels. The front cheek/temple boundaries also appear reshaped by the edit, so exact dummy silhouette preservation cannot be claimed.
- **Temple locks are too long.** They reach toward the jaw rather than staying short at the temples. The cap is quite sculpted and segmented instead of uniformly smooth and pulled back.
- The front braid edges read somewhat like two side sections around the neck before joining below it. The view-to-view braid structure and gathering point are approximate, not a fully consistent rotation-ready asset.

This is a retained raw single-attempt result, not a claim of full brief compliance or a production-ready recolorable layer. No retry was made because the user's explicit one-attempt limit overrides the brief's retry instruction.
