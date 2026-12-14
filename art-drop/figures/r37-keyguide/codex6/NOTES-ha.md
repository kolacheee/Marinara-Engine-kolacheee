# ha — Attempt 1

Exactly one built-in image-tool edit attempt was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only hairstyle ha (wedge) was requested. The exact prompt is recorded under `Attempt 1` in `PROMPTS-ha.md`.

`ha.png` is the raw tool output, copied byte-for-byte without resizing, palette snapping, cleanup, or any other image processing. It is 1536×1024. Its SHA-256 matches the tool output: `b7caffba6b5effb94a7b9b5d1d03a90c1fb25d8331eb2d610de9df7018ffc42f`.

## What works

- The front, right-facing side, and back views remain in the requested order and approximately the original locations.
- The hair reads as a broad chin-length wedge, with a heavy side-swept fringe, covered ears, and thick flared ends.
- The back skull appears fully covered. No obvious yellow holes appear above the hairline, and there are no shoulder cutouts in the hair.
- No body, clothing, accessories, facial features, labels, or props were added. Hair stays well above y=960.

## Weaknesses and brief violations

- The background is no longer flat exact #FF00FF. Its most common RGB value is (252, 4, 250); the upper-left pixel is (240, 15, 239).
- The required restricted palette is not preserved. The output has 31,634 distinct RGB colors, including many near-grey, yellow, olive, and magenta variations.
- Exposed dummy pixels were repainted and softened. For example, the front neck at (280, 690) changed from (150, 120, 0) to (158, 116, 2), and the exposed front head at (280, 590) changed from (255, 240, 60) to (253, 214, 11).
- Pixel edges are softened and the block sizes/alignment do not consistently follow the original 10×10 grid. The outline is not reliably the exact specified color or width.
- Head and neck contours appear slightly shifted or reshaped; exact geometry preservation cannot be claimed even though the overall layout is similar.
- The ends are somewhat rounded and uneven, so the thick blunt wedge silhouette is only approximate. Highlight placement is less coherent across the three views than the style reference's broad flowing locks.

The source itself already contains several yellow/olive shading blocks, despite the brief describing flat dummy colors. The prompt prioritized preserving those existing source pixels; the result nevertheless changes them.

This is not a fully compliant production asset. The user's explicit one-attempt limit overrode the brief's retry instruction. The imperfect raw result is retained at the requested `out/ha.png`; no second attempt or corrective processing was performed.
