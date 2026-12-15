# ec — single built-in image-tool attempt

Saved `out/ec.png` as an unmodified byte copy of the raw built-in image-tool result. Exactly one image-tool call was made; no retouching, compositing, resizing, palette cleanup, or second attempt was performed. Both input and output are 1536 × 1024.

## Honest weaknesses

- The requested back-ear simplification was not convincingly achieved. Both back ears retain multiple skin-tone clusters and dark interior-looking shading; they do not clearly read as smooth outer surfaces with just a light face and one darker lower/joining tone.
- Pixel-for-pixel preservation failed: an RGB comparison found 1,305,328 changed pixels overall, including 413,760 in FRONT (x 48–527), 402,777 in SIDE (x 528–1007), and 414,383 in BACK (x 1008–1487).
- 1,299,052 changed pixels lie outside the approximate back-ear boxes (x 1133–1188 and 1317–1364, y 541–601). These boxes are only a rough diagnostic region, not exact ear masks.
- The image visually retains the overall layout and coarse pixel-art appearance, but exact ear outlines, silhouettes, grid alignment, head pixels, and background pixels cannot be claimed preserved. The output is not suitable as a verified drop-in pixel-exact sprite layer.
- The output has only one pixel exactly equal to #FF00FF, so the requested exact flat magenta background is not satisfied.
- The supplied source also has varied near-magenta pixels rather than a uniform exact #FF00FF background (its most common RGB value is 252, 4, 250; the output's is 252, 3, 250). The comparison above measures changes against the actual supplied source, not against an idealized background.

## Prompt used

Use case: precise-object-edit. Edit target: first input ec-in.png (1536x1024 sprite sheet). Second input style-ref-r26.png is STYLE ONLY, never copy its characters, clothes, hair or composition. Change ONLY the interior skin pixels of BOTH ears in the BACK view, the rightmost view at x=1008-1487. The ears are approximately at x=1133-1188 and x=1317-1364, y=541-601. In this view we see the BACK of each ear: repaint each as a smooth outer back surface using the same existing skin colours, with a soft lighter flat face and only one slightly darker tone along the lower edge and where the ear joins the head. Remove every inner hollow, inner cup, inner fold, dark interior cavity and front-facing inner shading from these two back-view ears. Preserve EXACTLY each ear's silhouette, size, position, and 1 px near-black outline. Preserve the existing 10x10 pixel-art block grid, hard edges and flat colour clusters, without smoothing, gradients, texture or antialiasing. Pixel-for-pixel lock ALL other pixels: FRONT view x=48-527, SIDE view x=528-1007, every yellow placeholder head and neck including their existing shading, and the flat #FF00FF magenta background. Preserve canvas size 1536x1024, full framing and all placements; no crop or resizing. Do not add text, labels or any objects. Output the full edited original image.

