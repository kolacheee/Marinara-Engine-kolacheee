# n3 — tails

## Result and provenance

`n3.png` is the fourth and best available attempt, saved byte-for-byte from the built-in image tool. Four attempts were used, reaching the requested maximum. It is not a fully compliant result. No shrinking, recoloring, palette snapping, cleanup, or other image postprocessing was performed.

Every attempt edited `head-guide-key3.png` with `style-ref-r26.png` attached as a style-only reference. Only design n3 was attempted. Exact prompts are recorded in `PROMPTS-n3.md`.

## What works

- Canvas is 1536 × 1024, with the three views ordered front, right-facing side, back and ample empty space above.
- The character has high twin tails, blue ribbons, a blunt fringe, green eyes, and an open cheerful mouth. Hair hangs well past the neck; the selected back view has a continuous hair mass covering the neck.
- No body, shoulders, clothes, props, ground, or text was added.
- No exact original yellow/olive guide RGB colors remain in the selected image, and no obvious yellow or olive placeholder regions are visible.

## Remaining weaknesses

- Anatomy is not locked exactly to the guide. The front face is narrower and its chin appears roughly 10–20 image pixels below the original y642 jaw boundary. The profile jaw also differs from the original contour. The visible front neck is shortened by the low jaw; the side neck appears to end near y723 rather than the guide's y732. Placement and stub widths are approximate, not exact.
- Hair rises above the guide skull, as expected for added hair, but the obscured skull dimensions cannot be certified as preserved exactly.
- The palette requirement fails. Read-only inspection found 75,796 distinct RGB colors; only 39 of 1,572,864 pixels exactly match any of the 16 allowed colors including the background. The dominant background color is #FC03FA, not #FF00FF, and the background varies slightly.
- Despite the chunky appearance, edges and interior colors contain fine variations. Uniform hard-edged 10×10 blocks and the no-antialiasing requirement are not met exactly.
- The profile primarily shows one overlapping tail; the two-tail construction is clearer in the front and back views.

## Rejected attempts

- `rejected/n3-attempt-1.png`: front chin significantly below the guide jaw boundary, shortening the visible neck; approximate pixel grid and colors.
- `rejected/n3-attempt-2.png`: front jaw still below the boundary and visible neck shortened; approximate geometry and pixel rendering.
- `rejected/n3-attempt-3.png`: low chin persists; back neck exposed rather than covered by a continuous descending hair mass; approximate geometry and pixel rendering.

Attempt 4 was retained because the longer tails and continuous back hair better satisfy the design, but it remains a best available raw attempt rather than a strict pass. No fifth attempt was made.

## File integrity

Selected source: `/home/kolache/.codex/generated_images/01a27600-dd3e-7a13-b47b-e2d3d4751ee3/exec-720aadb5-61c5-4192-a083-5c8a91334d19.png`.

The saved `n3.png` is byte-identical to that source. SHA-256: `f78ac1f34df20f9e630afba0cecdded1d414604e4f96eac9a4da9271e29ec128`.
