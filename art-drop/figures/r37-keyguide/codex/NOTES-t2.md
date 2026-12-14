# t2 — crop

## Deliverable

`t2.png` is the raw 1536×1024 PNG from the third built-in image-tool edit, copied byte-for-byte. Each of three attempts used `head-guide-key.png` as the edit target and attached `style-ref-r26.png` as a style-only reference. Only t2 was edited in this run. No resizing, palette snapping, compositing, or cleanup was performed.

**This is a noncompliant candidate, not an accepted production asset.** Three attempts were made; all are retained in `rejected/t2-attempt-01.png` through `rejected/t2-attempt-03.png`. Attempt 03 was selected for its clearer curls, visible cropped nape, friendly grin, and shoulder height closer to the guide than attempt 02. Exact prompts are in `PROMPTS-t2.md`.

## Honest weaknesses

- The tool redrew the yellow bodies. Their shapes and shading are close visually but not preserved exactly. In the original occupied body region at rows 712–831, only 19 of 79,000 pixels retain their original RGB values in the selected output. Side-view body contours also shift slightly.
- The background is not exact flat `#FF00FF`: the most frequent RGB colour is `(251, 5, 249)`, and only one pixel is exact magenta. This fails the key-colour requirement.
- The output contains 76,728 distinct RGB colours. It does not obey the specified limited palette. Skin also reads warmer/oranger than the requested swatches.
- Edges and shading contain softness and colour variation. Many marks approximate the coarse grid, but uniform solid 10×10 blocks and exact one-block outlines were not achieved.
- Head proportions changed: the front face is taller and less broad/square than requested. The crown is large, but the minimum 1.4× guide-head width is not reliably achieved in every view.
- The same short curly hairstyle is recognizable across the views, with a forehead curl and cropped nape, but temple and curl shapes are not perfectly consistent between front and profile.
- Skin is visible at all three necks, including the back nape. No obvious yellow patch remains inside the faces, but exact head/neck coverage cannot be certified because the tool changed the silhouettes and neck junctions.

View order, right-facing profile, grey hair, green eyes, heavy brows, white teeth, visible skin nape, and the general composition are retained visually. No clothes, props, ground, or labels were added. The repeated raw edits did not achieve the brief's strict preservation constraints; the image has been left raw as requested.
