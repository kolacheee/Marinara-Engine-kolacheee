# n4 — beard

Selected attempt: **3 of 4**, saved as `out/n4.png`. This is the closest geometry match among the four attempts, not a fully compliant result. The four-attempt limit has been reached.

Built-in image tool used in edit mode. Every attempt attached `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only n4 was worked on. Full submitted prompts are in `PROMPTS-n4.md`.

## Raw preservation

- Canvas: 1536 × 1024.
- Selected output is byte-identical to the tool's attempt-3 PNG. No shrinking, palette snapping, cleanup, compositing or other image alteration.
- SHA-256: `32f75d969bf7aaa7e46841af4693611d943643ec59096b96819c27fa8ff936a0`.
- Raw source: `/home/kolache/.codex/generated_images/01a27604-d8d5-7031-8b80-748e349c1e7a/exec-fbf8d95d-f416-432b-ab48-18b79fc31d38.png`.

## What works

The three views remain front, right-facing profile, back. They depict the same bald-crowned, grey-haired elderly man with a bushy ring of hair, big nose, large moustache and beard hiding the mouth. The rear view has no facial features. There are no bodies, shoulders, clothes, props, ground or text. Hair masses are continuous. No obvious yellow or olive placeholder region remains visually.

## Honest weaknesses

- Geometry is approximate, not locked. The crown starts around y455 instead of y462. Approximate art bounds, excluding near-magenta background, are front `(147,455)–(421,735)`, side `(624,455)–(883,735)`, rear `(1112,455)–(1384,735)`; these include hair and beard and are not skull measurements.
- Front/rear necks visibly extend to roughly y734 rather than stopping at y722; side also extends slightly below its y732 limit. Stub silhouettes are not exact. The front neck has irregular shading rather than a completely plain lower area.
- The beard conceals the anatomical jaw/chin boundary, so exact jaw-line preservation cannot be verified. Skull/face shapes have been redrawn, rather than demonstrably preserving every guide boundary.
- Pixels are coarse in appearance but not an exact uniform guide-aligned 10×10 grid. Fine edge variation and soft/intermediate color transitions remain.
- Palette and background fail the exact-color requirement. Read-only RGB inspection found 42,295 distinct colors and 1,572,843 of 1,572,864 pixels outside the brief's complete allowed palette. Only one pixel is exactly #FF00FF. The most common background color is approximately #FC04FA. The background looks magenta but is neither exact nor perfectly flat.
- Hair width is approximately 274 pixels at front and 272 at back, slightly below the requested 280-pixel minimum for a 200-pixel guide head. The face reads somewhat stern rather than clearly kind and squinting. Brows contain grey highlights rather than using only the required dark brow color.
- Large lock shapes are present, but the beard is more compact than the especially huge, flowing version requested.

## Attempt disposition

1. `rejected/n4-attempt-1.png`: character recognizable, but too-fine detail and soft shading; visible side/rear necks extend well below the guide.
2. `rejected/n4-attempt-2.png`: coarser clusters, but crowns move upward substantially and necks extend downward substantially.
3. `n4.png`: selected as closest overall to guide geometry; limitations above remain.
4. `rejected/n4-attempt-4.png`: crown height improves, but side/rear necks extend far below their stubs and develop bottom outlines; rejected in favor of attempt 3.

No fifth attempt was made.
