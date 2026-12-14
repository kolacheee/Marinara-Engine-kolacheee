# c3 — bowl

Selected attempt 4 at the requested four-attempt limit. This is the closest retained compromise, **not a strict pass of BRIEF5.md**.

## Deliverables and method

- `out/c3.png`: raw built-in image-tool output, copied byte for byte from the generated PNG. Canvas is 1536x1024. No resizing, palette snapping, cleanup, compositing or other image processing was applied.
- All four calls edited `head-guide-key3.png` with `style-ref-r26.png` attached explicitly as style-only reference. Each call started from those original inputs.
- Exact prompts are in `out/PROMPTS-c3.md`.
- Rejected outputs are retained as `out/rejected/c3-attempt-1.png`, `c3-attempt-2.png`, and `c3-attempt-3.png`.
- Only design c3 was produced in this run. Other designs were not modified.

## What the selected image achieves

Three views in the requested front / right-facing profile / back order; a recognizably consistent grey bowl haircut with one tuft; a small-child face with large green eyes and a closed smile. Hair is continuous. The back has no facial features. No body, shoulders, clothes, props, ground or text were added. Yellow and olive placeholders are visually replaced with hair/skin. Neck bottoms visually have no dark horizontal closing outline.

## Remaining weaknesses

- **Jaw position fails.** Front chin and outline fall roughly around y660–675 instead of ending at y641. The profile chin also sits below the original y651 endpoint. The tool repeatedly lowered the faces despite explicit boundary instructions.
- **Necks are not exact copies of the original masks.** A read-only near-magenta-background threshold over y690–749 gives front x246–326, bottom y721 (guide x248–327, bottom y721); side x714–808, bottom y729 (guide x718–807, bottom y731); back x1207–1288, bottom y721 (guide x1208–1287, bottom y721). These are approximate rendered extents because edges contain intermediate colors. Upper neck geometry also differs, and the lowered jaw hides more of each stub.
- **Hair width is short of the required 1.4x in the final selection.** Front and back silhouettes are approximately 270px wide against the guide's 200px heads; the side silhouette is narrower still. Earlier attempts had broader hair but worse overall face/neck placement.
- **Pixel grid fails strict uniformity.** The image reads as chunky pixel art, but details and boundaries do not consistently follow the original 10x10 grid. Some feature pixels are smaller, and edges contain softened/intermediate pixels.
- **Exact palette and flat background fail.** Read-only RGB inspection finds 39,439 distinct colors. The most common background color is #FC03FA, not #FF00FF, with nearby variations. Only 94 of 1,572,864 pixels exactly match any entry in the complete allowed palette. Hair, skin, eyes and outlines are visually similar to the requested colors but are not exact swatches.
- The bowl fringe has pronounced pointed divisions and the smile reads somewhat cheerful rather than especially shy. Neck shadow shapes are stepped and less plain than the requested simple band.

## Attempt decisions

1. Rejected: lowered jaw, shifted stub, uneven fine detail.
2. Rejected: lowered front jaw, fine facial pixels, inaccurate neck silhouette.
3. Rejected: lowered front/profile chins and inaccurate neck geometry; grid/palette not exact.
4. Selected under the attempt cap for the bowl silhouette and closer lower-neck extent, with the failures above disclosed. No fifth attempt was made.

Raw output SHA-256: `4ebce008f56a3534d72389f9f7f829107420f0256f1f195624692c56b3fa4a2e`.
