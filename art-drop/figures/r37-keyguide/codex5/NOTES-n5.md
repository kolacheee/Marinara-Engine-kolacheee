# Notes — n5 cloud

Selected attempt 2 of 4 as `out/n5.png`, the closest of the four results to the guide's jaw placement and coarse pixel treatment. This is a best available raw result, not a fully compliant result. Stopped at the requested four-attempt limit.

Generated with the built-in image tool as an edit of `head-guide-key3.png`, with `style-ref-r26.png` attached only for style. The saved PNG is byte-for-byte identical to attempt 2's tool output. No shrinking, palette snapping, cleanup, compositing or other image modification was performed. Exact prompts are in `PROMPTS-n5.md`.

## What matches

- Canvas is 1536 × 1024, with substantial empty upper space and magenta-looking background.
- Front, right-facing side, back appear in the required order, showing the same adult woman and broadly consistent hairstyle.
- Large round grey curl cloud, wide blue hairband, full lips and half-lidded green eyes are present. Hair is wider than 1.4 times the guide head width.
- No body, shoulders, clothing, props, ground or text. No obvious yellow head or olive neck placeholders remain visually.
- Hair masses are connected and fully drawn. Back hair ends above an exposed skin neck stub.

## Remaining weaknesses

- Anatomy is not locked exactly to the guide. The front face is narrower and its chin outline ends approximately around y658, below the required y642 jaw boundary. Side jaw placement is closer but still not exact.
- Neck geometry drifts: the front stub is slightly shifted/wider toward the left; the side stub appears to end above its required y732 bottom. The original contours are not faithfully preserved. Neck shading includes extra stepped patches rather than only the requested simple shadow band and plain lower area.
- Pixel clusters are visibly coarse but do not follow the exact uniform 10 × 10 source grid; some blocks are closer to 13 pixels and fine edge transitions remain. This fails the strict hard-edge/no-antialiasing requirement.
- The palette is not exact. Read-only RGB inspection found 54,685 unique colors; 1,572,825 of 1,572,864 pixels fall outside the specified exact color set. The most common background color is RGB (252, 3, 250), not #FF00FF, and the background varies slightly. Skin, hair, outlines and band also include extra shades. No palette cleanup was applied.
- Curls read as large stylized spiral clusters rather than a particularly tight curl texture. The intended calm expression is present, but fine likeness and size consistency between front and profile remain imperfect.

## Attempts retained

- Attempt 1: `rejected/n5-attempt-1.png` — lowered front chin, shortened visible neck, fine/soft rendering and palette drift.
- Attempt 2: selected as `n5.png` — closest geometry and coarse curls, with the limitations above.
- Attempt 3: `rejected/n5-attempt-3.png` — shifted/enlarged front anatomy, lowered jaw, softer detail and oversized hair spread.
- Attempt 4: `rejected/n5-attempt-4.png` — lowered front and profile jaws, shortened visible necks, grid and palette drift.

Only design n5 was produced. Other design files were left untouched.
