# Edit notes

- Used the built-in image tool exactly once with `ed-in.png` as the edit target and `style-ref-r26.png` as a style-only reference.
- `out/ed.png` is the raw tool output, copied without retouching, compositing, resizing, or palette correction. Canvas remains 1536 × 1024.
- Both back-view ears now read as smooth outer surfaces, with pale skin faces and darker lower edges; the prominent inner cups are removed.

## Weaknesses and verification

- The strict pixel-for-pixel preservation requirement was NOT met. RGB comparison found 1,218,182 changed pixels out of 1,572,864, including 374,239 in the front-view column and 392,718 in the side-view column. Many differences are subtle colour shifts, but protected areas are not identical.
- The background is not exact #FF00FF. The source itself contained no exact #FF00FF pixels; the output's most common colour is RGB (252, 3, 250). The raw result preserves neither an exact chroma-key colour nor the original background pixels.
- Ear silhouettes and outlines look broadly similar, but exact preservation failed: a rough near-black mask check (all RGB channels below 80) in the two back-ear bounding boxes found 498 and 411 differing mask pixels. This check is approximate and does not isolate only outline pixels.
- Skin faces retain subtle texture/colour variation rather than perfectly flat clusters. Exact 10×10 block-grid alignment and 1 px outline fidelity cannot be claimed. Lower-edge shading is fairly broad in places.
- No second image-tool attempt or corrective editing was performed, as requested.

## Prompt used

Use case: precise-object-edit. Asset type: pixel-art game sprite layer. Image 1 (ed-in.png) is the edit target. Image 2 (style-ref-r26.png) is STYLE ONLY; do not copy characters or content from it. Edit image 1 at its original 1536x1024 canvas size. It shows FRONT at x48–527, SIDE at x528–1007, BACK at x1008–1487. Change ONLY the skin interiors of BOTH ears in the rightmost BACK view. These ears are seen from behind: repaint every back-view ear as a smooth solid outer back of the ear in the SAME skin colours, with a soft lighter flat face and only one slightly darker tone along the lower edge and where the ear joins the yellow head. Completely eliminate the brown interior cup/hollow, inner fold, and dark inner shading in BOTH back-view ears. No enclosed dark inner shapes, no recessed anatomy, no inner rim. Use hard edges and flat colour clusters on exactly the existing 10x10 pixel-art block grid, no gradients or blur. Preserve each back-view ear's exact silhouette, size, position, and existing 1 px near-black outline. All pixels outside the back-view ear interiors MUST remain exactly unchanged: entire front and side views, all yellow placeholder head/neck pixels, all magenta #FF00FF background, borders, spacing, canvas and framing. Do not redraw or restyle those protected regions. Return the complete edited original sheet, not a crop. No additional content.

