# h5 — bun

## Deliverable

out/h5.png is the raw built-in image-tool retry, copied byte-for-byte, with no resizing, cleanup, palette snapping, compositing, or other image post-processing. Canvas: 1536×1024. Source and destination SHA-256 both equal 8f8aaea4037ca5c0b86b8d541d91e7287dd33ddf1004ecb3037ab8b471680cac.

Read both briefs. Edited head-guide.png with style-ref-r26.png explicitly identified as STYLE ONLY and out/rejected/h5-a1.png as the initial design reference. The first output of this run is preserved as out/rejected/h5-a2.png. One targeted retry used a2 as the design reference. Original a1 was left unchanged. Only h5 output files were written; repo/ and other designs were not touched.

## Visual review

- High messy grey bun, narrow side locks, round cheerful face, and open smile preserve the supplied h5 personality.
- View order is FRONT left, SIDE facing right middle, BACK right. Positions and scale look close to the guide, but exact preservation fails.
- Ribbon placement improved: front shows only the band, side shows the bow behind the bun (left of the right-facing profile), and back shows a centered bow. Loops are rather rectangular and differ across views, so this is not a geometrically exact turnaround.
- Neck skin and adjacent gaps remain visible; hair does not fill the central jaw-to-shoulder space.

## Honest weaknesses — fails strict acceptance

- **Eye correction remains unsuccessful.** Green is brighter, but white still forms an edge sliver / L-like patch, especially on the left front eye and the side eye. The required single square glint inside a solid #20c040 iris was not reliably produced. Eye rims read mainly as heavy upper lashes. The explicit pixel-pattern retry did not resolve this.
- **Background is not flat #FF00FF.** Only 6 of 1,572,864 image pixels are exactly #FF00FF. The most frequent color is #FA04F9 (189,476 pixels). The magenta field contains subtle variation.
- **Palette is not exact.** The RGB output contains 73,362 distinct colors. Hair reads grey and accessories blue, but their shades are not constrained to the prescribed hex values. Iris and glint colors are not guaranteed exact either.
- **10×10 grid compliance fails.** Overall silhouettes are stepped, but there are uneven blocks, sub-grid details, soft boundaries, and variation within nominally flat clusters.
- **Mannequin pixels are not preserved.** In the region y≥700, all 87,160 non-magenta guide pixels differ from the output. This measures exact pixel preservation; it does not mean every silhouette point shifted. Exact body, size, and registration preservation cannot be claimed.
- Fringe is heavier than wispy; bun contours vary across views. Hair width is not clearly 1.4× the bare head in every view.

This is the requested unchanged raw output, not a fully compliant accepted sprite. Remaining defects are disclosed rather than repaired through prohibited post-processing.

## Final prompt — built-in image tool

```text
EDIT image 1 head-guide.png into ONLY h5 bun. Image 2 is STYLE ONLY, do not copy characters. Image 3 h5-a2.png is the exact desired h5 design and ribbon placement. Preserve image 3 design and personality, but correct its white eye slivers and render with the exact guide's flat pixel technique.
CANVAS 1536x1024. The actual edit base is IMAGE 1. Copy its original background pixels and its original body pixels below chin WITHOUT redrawing them. Keep identical mannequin scale and registration: front left, right-facing side middle, back right. Preserve neck skin exposed between chin and shoulders, and magenta gaps beside neck. No clothes text props.
Copy the high messy grey bun, fringe, two narrow long side locks, round cheerful face and open smile from IMAGE 3. Hair broad flowing highlight clusters and 1-block outline, 1.4x bare head width. Ribbon placement from IMAGE 3 is correct: blue band ONLY visible in FRONT, bow entirely at BACK of bun; side view bow on left behind bun; rear view bow centered at bun base. Do not put front bow back.
SOLE DESIGN CORRECTION is EYES: REMOVE THE L-SHAPED WHITE from all eyes. Both front eyes and one side eye have exactly this pixel pattern, each character in this diagram is one solid 10x10 image-pixel square:
DDDDD
DGWGD
DGGGD
DDDDD
D = #24161f rim, G = #20c040 iris, W = #ffffff single glint square. THREE green-width by TWO green-height interior, with one top-center cell replaced by white, so white has green beside it and below it. NO white sliver at the left or right edge, NO sclera, NO separate pupil, NO second white cell. Bright green, not dark green. Place at existing eyes without changing face expression. Match the diagram literally. Diagram is an instruction, DO NOT print text in image.
TECHNICAL: completely flat #FF00FF field, no texture or color variation. Pixel artwork on exact 10x10 image-pixel block grid matching guide. Square edges. Flat color fills, no blur, antialiasing, gradients, dithering, speckle, subpixel marks or tiny details. Do not adopt image 3's texture or color errors. Palette only hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; outline/brows/lashes #24161f; ribbon #183080 #2848c0 #6088f0; eyes #20c040 and #ffffff; lips #a04848; skin only original guide shades. Raw 1536x1024 PNG.
```
