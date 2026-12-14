# c1 rerun notes

## Result and status

Saved `out/c1.png` as a byte-for-byte copy of raw built-in image-tool attempt 3. **This is the closest candidate, not a passing result.** All four attempts failed mandatory geometry requirements. Stopped at the requested limit of four attempts.

Only c1 was worked on. Every call edited `head-guide-key3.png` with `style-ref-r26.png` supplied as a style-only reference. No resizing, palette snapping, compositing, cleanup, or pixel edits were applied to outputs. Python/Pillow was used only to inspect existing pixels.

## Selected candidate: honest weaknesses

- Front chin outline is around y=660–669, roughly 20–28 pixels below the required final jaw row y=632–641. Skin remains below the prescribed jaw boundary. The primary rerun requirement is therefore unmet.
- Front neck is approximately x=234–323 rather than upper x=258–317 and lower x=248–327. It is shifted left and too wide. Back neck is approximately x=1204–1293 rather than upper x=1218–1277 and lower x=1208–1287.
- Front/back foreground ends around y=719 rather than y=721. Side ends at y=731, but its width and jaw alignment are not exact.
- There is a visible shadow band under the chin and lighter lower neck; no obvious interior neck crease or dimple. However, the neck footprint is still incorrect.
- Hair is broadly domed with one visible cowlick per view, but its lobed fringe is not the requested even rounded mushroom edge. The cowlick's consistent rear placement across the views is not securely established.
- The face has open green eyes, freckles, and a visible tooth gap, but its features sit too low and the full original round head shape is not faithfully preserved.
- Canvas dimensions are correct: 1536×1024. Order is front, right-facing profile, back. There are no bodies, shoulders, clothes, props, or text.
- The rendering does not obey the exact palette or uniform 10×10 guide grid. Read-only inspection found 43,109 distinct RGB values. The dominant background color is approximately #FC03FA, not exact flat #FF00FF. There are softened/color-varied pixel edges and details smaller than the required blocks.
- No obvious yellow or olive placeholder regions remain visually, but this does not compensate for the palette and geometry failures.

## Attempt record

1. `out/rejected/c1-attempt-1.png`: chin lowered to approximately y=690, neck endpoints around y=753, shaggy hair. Rejected.
2. `out/rejected/c1-attempt-2.png`: smoother mushroom silhouette, but front chin around y=670, drifted neck footprint/endpoints and lowered face. Rejected.
3. `out/rejected/c1-attempt-3.png`: closest compromise for jaw height and stub endpoints; still fails exact geometry and pixel/palette rules. Preserved as rejected and also copied unchanged to `out/c1.png`.
4. `out/rejected/c1-attempt-4.png`: front jaw again near y=670, incorrect neck footprint and lobed/shaggy hair edge. Rejected.

All coordinates for generated outputs are approximate visual/read-only raster measurements; guide coordinates are exact. Foreground spans were inspected using a near-magenta background threshold because the raw output background is not a single exact color.

Exact submitted prompts are in `out/PROMPTS-c1.md`.

