# n1 crown — result and honest weaknesses

Selected raw result: `out/n1.png` (attempt 4). Used the built-in image tool to edit `head-guide-key3.png`, with `style-ref-r26.png` attached as style-only reference on every attempt. Four attempts total; the attempt limit is exhausted. This is the best retained candidate, **not a fully compliant result**.

## What works

- 1536×1024 canvas; front, right-facing profile, back ordering.
- Recognizable same grey-haired woman across three views, with crown braid, temple wisps, small rear knot, round cheeks, laugh-line hints and closed smile.
- Large outlined hair, approximately centered at the guide positions, with continuous masses and no obvious shoulder-shaped gaps.
- No body, shoulders, clothing, props, ground or text. No visible yellow or olive placeholder patches remain.
- Skin-colored necks, side outlines, straight bottoms and no apparent horizontal bottom outline. Attempt 4 has the simplest under-jaw shadow band.

## Remaining failures and weaknesses

- The anatomy does not preserve the source masks exactly. The front chin outline sits approximately around y660–669, below the required y632–641 final jaw row. The profile chin is also too low. This shortens the visible neck relative to the guide.
- Neck silhouettes and bottoms are visually close but not pixel-identical to the source. Front/back bottoms appear around y721 and the side around y730; exact original contours were not retained.
- The image is pixel-styled rather than strict 10×10 block art. Edge smoothing, smaller details and color variation remain; blocks do not consistently follow the guide grid.
- The exact palette fails. Read-only RGB inspection found 43,468 distinct colors and 1,572,826 of 1,572,864 pixels outside the allowed palette. There are zero exact #FF00FF pixels. The most common background color is RGB (252, 2, 249), rather than (255, 0, 255).
- The crown braid is somewhat oversized and partly reads as overlapping swept locks, especially in profile. The rear knot is clearer than its profile counterpart. The face reads as a stylized adult with laugh lines; middle age could be stronger.

## Attempts retained

1. `out/rejected/n1-attempt-1.png`: face/chin lowered substantially; necks widened/extended; too-fine softened pixels.
2. `out/rejected/n1-attempt-2.png`: closer geometry, but lower jaw and neck boundaries still drift; softened pixels; rear knot insufficiently distinct.
3. `out/rejected/n1-attempt-3.png`: front chin below guide boundary; inconsistent grid and a more curved under-chin shadow.
4. `out/n1.png`: selected for clearer braid/knot, closed smile and simpler neck shadow. Still fails strict geometry, grid and palette requirements as detailed above.

## Raw-file verification

No shrinking, palette snapping, cleanup, compositing or other image postprocessing was performed. Pillow was used only for read-only inspection. The output was copied byte-for-byte from the tool's PNG, and source/destination SHA-256 hashes match:

`6ee1ad2520afc09aa8f1e8492eb34cc91e076e6508f8f47f15394e7a36661140`

Full verbatim prompts and input roles are in `out/PROMPTS-n1.md`.
