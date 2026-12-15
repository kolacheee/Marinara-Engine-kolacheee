# eb edit notes

- Used the built-in image tool exactly once with eb-in.png as the edit target and style-ref-r26.png as a style-only reference.
- out/eb.png is the raw tool output, copied without retouching, compositing, resizing, or palette correction. Dimensions remain 1536 × 1024.
- Visually, both back-view ears now have broad lighter outer surfaces and darker lower edges; the obvious inner cups have been removed.

## Weaknesses

- The strict pixel-for-pixel preservation requirement failed. RGB comparison found 1,449,390 changed pixels overall: 453,400 in FRONT (x 48–527), 453,153 in SIDE (x 528–1007), and 450,779 in BACK (x 1008–1487).
- 1,427,006 changed pixels lie outside generous bounding boxes around the two back ears (x 1045–1169 and 1320–1449, y 530–619). Protected heads and background are therefore not preserved exactly.
- Exact outlines are not preserved: 3,631 source dark pixels (all RGB channels below 70) changed within those ear boxes. This colour comparison does not separately prove how much the silhouette geometry moved.
- The output has colour variation and softened pixel boundaries rather than a strictly limited flat palette and exact 10×10 block grid. The left back-ear bounding box alone contains 4,495 distinct RGB colours, including background and adjacent head pixels.
- The darker lower bands still use several shades. They are visually simpler than the original cavities but do not meet the requested single darker tone exactly.
- The source itself contains no exact #FF00FF pixels; its most frequent background colour is RGB (252, 3, 250). The output also varies in background colour, so it does not deliver a flat exact #FF00FF background.
- No retry or corrective processing was performed, respecting the one-attempt and raw-output requirements.

## Prompt used

Use case: precise-object-edit. Edit target: image 1, eb-in.png. Image 2, style-ref-r26.png, is STYLE ONLY (hard pixel edges and flat colour clusters); do not import its characters, clothes, composition, or details. Return the complete original 1536x1024 sprite sheet at exactly its original dimensions and placement. Change ONLY the interior skin pixels of BOTH ears in the rightmost BACK view (x 1008–1487). FRONT x 48–527 and SIDE x 528–1007 must stay pixel-for-pixel identical. The back-view ears are approximately at x 1052–1168 and x 1328–1443, y 534–612. We see the OUTER BACK of each ear: repaint each as a smooth simple outer skin surface in the same skin colours, with a soft lighter broad face and just one slightly darker tone confined along the lower edge and attachment to the head. Remove every inner hollow, inner cup, inner fold, dark interior cavity, and inner-ear line from those two back-view ears. Smooth means simple flat pixel colour clusters, NEVER gradients or blur. Preserve each ear's silhouette, size, position, stepped pixel geometry and existing 1 px near-black outline exactly. Keep the existing 10x10 pixel-art block grid, hard edges and flat clusters. Everything else including all front and side ears, all yellow placeholder heads and necks, and flat magenta #FF00FF background must remain pixel-for-pixel unchanged. No added text, no decorations, no global restyling, no cropping or resizing. Edit only those two back-ear interiors.

